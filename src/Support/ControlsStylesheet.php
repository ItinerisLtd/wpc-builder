<?php

declare(strict_types=1);

namespace Itineris\WpcBuilder\Support;

use Itineris\WpcBuilder\Controls\Contracts\HasAssets;

/**
 * The package-wide `dist/css/controls.css` stylesheet, defined once.
 * Shared by Customizer (which enqueues it unconditionally) and
 * Controls\Concerns\HasControlsStylesheet (so a control still declares it).
 * Both use the same handle, so WordPress enqueues it once.
 *
 * @phpstan-import-type EnqueuedAsset from HasAssets
 */
final class ControlsStylesheet
{
    /**
     * @return array<int, EnqueuedAsset>
     */
    public static function assets(): array
    {
        $src = Asset::url('css/controls.css');

        if ('' === $src) {
            return [];
        }

        return [
            [
                'type' => 'style',
                'handle' => 'wpc-builder',
                'src' => $src,
                'version' => Asset::version('css/controls.css'),
            ],
        ];
    }
}
