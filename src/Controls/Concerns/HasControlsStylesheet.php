<?php

declare(strict_types=1);

namespace Itineris\WpcBuilder\Controls\Concerns;

use Itineris\WpcBuilder\Controls\Contracts\HasAssets;
use Itineris\WpcBuilder\Support\ControlsStylesheet;

/**
 * Shared by every control whose only stylesheet is the package-wide
 * `dist/css/controls.css` (one CSS file, one block per control,
 * see that file). Enqueuing the same handle from multiple controls is
 * harmless; WordPress' asset APIs are idempotent per handle.
 *
 * @phpstan-import-type EnqueuedAsset from HasAssets
 */
trait HasControlsStylesheet
{
    /**
     * @return array<int, EnqueuedAsset>
     */
    private static function controlsStylesheetAssets(): array
    {
        return ControlsStylesheet::assets();
    }
}
