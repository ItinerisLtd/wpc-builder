'use strict';

// Content the editor showed before any edit maps back to the stored value, so TinyMCE's <p>/CRLF normalisation never rewrites it.
export function valueToSync( content, baselines, original ) {
	return baselines.has( content ) ? original : content;
}

// Core's pane reflow (e.g. on the first change) re-focuses the focused iframe, which blurs the editor body and swallows later keystrokes.
export function refocusAfterReflow( editor ) {
	if ( ! editor.isHidden() && editor.iframeElement && editor.iframeElement === document.activeElement ) {
		editor.focus();
	}
}

function attachVisualModeListener( editorId, push, onReady, onHide ) {
	if ( typeof window.tinymce?.on !== 'function' ) {
		return;
	}

	window.tinymce.on( 'AddEditor', ( event ) => {
		if ( event.editor.id !== editorId ) {
			return;
		}

		event.editor.on( 'change keyup input SetContent ExecCommand', push );
		// Deferred so plugins' own init handlers have finished touching the content.
		event.editor.on( 'init', () => window.setTimeout( () => onReady( event.editor ) ) );
		event.editor.on( 'hide', onHide );
		window.wp?.customize?.bind?.( 'pane-contents-reflowed', () => refocusAfterReflow( event.editor ) );
	} );
}

export function bindEditor( control ) {
	const container = control.container?.[ 0 ];

	if ( ! container ) {
		return;
	}

	const target = container.querySelector( '[data-wpc-builder-editor-target]' );

	if ( ! target ) {
		return;
	}

	const textarea = target.querySelector( 'textarea' );
	const setting = control.setting;

	if ( ! textarea || ! setting ) {
		return;
	}

	const editorId = textarea.id;
	// From the settings JSON, so it keeps the stored bytes; DOM values are CRLF-normalised.
	const original = setting.get();
	const baselines = new Set( [ textarea.value ] );
	let visualReady = false;

	const push = () => {
		let content = textarea.value;
		const editor = window.tinymce?.get?.( editorId );

		if ( editor && ! editor.isHidden() ) {
			if ( ! visualReady ) {
				return;
			}

			content = editor.getContent();
		}

		const value = valueToSync( content, baselines, original );

		if ( setting.get() === value ) {
			return;
		}

		setting.set( value );
	};

	const onReady = ( editor ) => {
		baselines.add( editor.getContent() );
		visualReady = true;
	};

	// The Code tab shows TinyMCE's saved serialisation, which can differ from getContent(), so it needs its own baseline.
	const onHide = () => {
		if ( setting.get() === original ) {
			baselines.add( textarea.value );
		}
	};

	textarea.addEventListener( 'input', push );
	textarea.addEventListener( 'change', push );

	if ( ! window.wp?.editor ) {
		return;
	}

	attachVisualModeListener( editorId, push, onReady, onHide );

	try {
		window.wp.editor.initialize( editorId, {
			tinymce: true,
			quicktags: true,
			mediaButtons: true,
		} );
	} catch ( error ) {
		if ( window.console?.warn ) {
			window.console.warn(
				'wpc-builder-editor: wp.editor.initialize() failed, falling back to a plain textarea.',
				error
			);
		}
	}
}

function bindWhenEmbedded( control ) {
	if ( 'wpc-builder-editor' !== control.params.type ) {
		return;
	}

	control.deferred.embedded.done( () => {
		bindEditor( control );
	} );
}

function init() {
	if ( ! window.wp?.customize ) {
		return;
	}

	window.wp.customize.control.each( bindWhenEmbedded );

	window.wp.customize.control.bind( 'add', bindWhenEmbedded );
}

if ( 'loading' === document.readyState ) {
	document.addEventListener( 'DOMContentLoaded', init );
} else {
	init();
}
