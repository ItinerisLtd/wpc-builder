<?php

declare(strict_types=1);

use Brain\Monkey\Functions;
use Itineris\WpcBuilder\Enums\SaveAs;
use Itineris\WpcBuilder\Support\AttachmentValue;

use function Itineris\WpcBuilder\Support\attachment_url;

/**
 * On a multisite whose attachments live on another site (itinerisltd/network-media-library),
 * wp_get_attachment_url() is false for every id, while wp_get_attachment_image_src() is
 * filtered to resolve it on the media site.
 */
it('returns the attachment url when WordPress resolves it', function (): void {
    Functions\when('wp_get_attachment_url')->justReturn('https://example.test/logo.png');
    Functions\expect('wp_get_attachment_image_src')->never();

    expect(attachment_url(42))->toBe('https://example.test/logo.png');
});

it('falls back to the full-size image source when the url is not resolved on this site', function (): void {
    Functions\when('wp_get_attachment_url')->justReturn(false);
    Functions\expect('wp_get_attachment_image_src')
        ->once()
        ->with(42, 'full')
        ->andReturn(['https://media.example.test/logo.png', 300, 100, false]);

    expect(attachment_url(42))->toBe('https://media.example.test/logo.png');
});

it('returns an empty string when neither lookup resolves the id', function (): void {
    Functions\when('wp_get_attachment_url')->justReturn(false);
    Functions\when('wp_get_attachment_image_src')->justReturn(false);

    expect(attachment_url(42))->toBe('');
});

it('stores the media-site url when saving an id as url', function (): void {
    Functions\when('wp_get_attachment_url')->justReturn(false);
    Functions\when('wp_get_attachment_image_src')->justReturn(['https://media.example.test/logo.png', 300, 100, false]);
    Functions\when('esc_url_raw')->returnArg();

    expect(AttachmentValue::sanitize(42, SaveAs::URL))->toBe('https://media.example.test/logo.png');
});
