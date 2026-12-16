<?php

declare(strict_types=1);

use Brain\Monkey\Functions;
use Itineris\WpcBuilder\Support\ControlsStylesheet;

it('declares the package-wide controls stylesheet under the shared handle', function (): void {
    Functions\when('content_url')->justReturn('https://example.test/app');

    $assets = ControlsStylesheet::assets();

    expect($assets)->toHaveCount(1)
        ->and($assets[0]['type'])->toBe('style')
        ->and($assets[0]['handle'])->toBe('wpc-builder')
        ->and($assets[0]['src'])->toEndWith('/css/controls.css');
});
