<?php

declare(strict_types=1);

use Brain\Monkey\Functions;
use Itineris\WpcBuilder\Controls\Image as ImageControl;
use Itineris\WpcBuilder\Controls\Repeater as RepeaterControl;

require_once __DIR__ . '/../../Fixtures/Controls/wp-customize-control-double.php';

beforeEach(function (): void {
    Functions\stubTranslationFunctions();
    Functions\when('esc_attr')->alias(static fn (string $value): string => htmlspecialchars($value, ENT_QUOTES));
    Functions\when('esc_html')->alias(static fn (string $value): string => htmlspecialchars($value, ENT_QUOTES));
    Functions\when('esc_url')->returnArg();
    Functions\when('wp_kses_post')->returnArg();
});

$render = function (mixed $value): string {
    $control = new ImageControl(null, 'acme_logo', ['label' => 'Logo', 'stubbedValue' => $value]);

    ob_start();
    $control->renderContent();

    return (string) preg_replace('/\s+/', ' ', trim((string) ob_get_clean()));
};

it('previews a stored id whose attachment lives on another site of the network', function () use ($render): void {
    Functions\when('wp_get_attachment_url')->justReturn(false);
    Functions\when('wp_get_attachment_image_src')->justReturn(['https://media.example.test/logo.png', 300, 100, false]);

    $html = $render(711);

    expect($html)->toContain('src="https://media.example.test/logo.png"')
        ->and($html)->not->toContain('No image selected');
});

it('still shows the placeholder when the id resolves nowhere', function () use ($render): void {
    Functions\when('wp_get_attachment_url')->justReturn(false);
    Functions\when('wp_get_attachment_image_src')->justReturn(false);

    expect($render(711))->toContain('No image selected');
});

it('rehydrates a repeater image sub-field whose attachment lives on another site', function (): void {
    Functions\when('wp_get_attachment_url')->justReturn(false);
    Functions\when('wp_get_attachment_image_src')->justReturn(['https://media.example.test/logo.png', 300, 100, false]);
    Functions\when('get_attached_file')->justReturn(false);

    $control = new RepeaterControl(null, 'acme_logos', [
        'fields' => ['image' => ['type' => 'image']],
        'stubbedValue' => [['image' => 711]],
    ]);
    $control->to_json();

    expect($control->json['value'][0]['image'])->toBe([
        'id' => 711,
        'url' => 'https://media.example.test/logo.png',
        'filename' => '',
    ]);
});
