<?php

namespace App\Services;

use App\Models\Alert;
use App\Models\Pilgrim;

class AlertService
{
    /**
     * Create an alert for a pilgrim
     */
    public function createAlert(int $pilgrimId, string $type, string $message): Alert
    {
        return Alert::create([
            'pilgrim_id' => $pilgrimId,
            'type' => $type,
            'message' => $message,
        ]);
    }

    /**
     * Create health alert for diabetic pilgrim
     */
    public function createHealthAlert(Pilgrim $pilgrim): ?Alert
    {
        if ($pilgrim->type_diabete) {
            return $this->createAlert(
                $pilgrim->id,
                'health',
                "Pilgrim {$pilgrim->full_name} has diabetes type: {$pilgrim->type_diabete}"
            );
        }

        return null;
    }

    /**
     * Get all alerts for a pilgrim
     */
    public function getPilgrimAlerts(int $pilgrimId)
    {
        return Alert::where('pilgrim_id', $pilgrimId)
            ->orderBy('created_at', 'desc')
            ->get();
    }

    /**
     * Get alerts by type
     */
    public function getAlertsByType(int $pilgrimId, string $type)
    {
        return Alert::where('pilgrim_id', $pilgrimId)
            ->where('type', $type)
            ->get();
    }

    /**
     * Delete alert
     */
    public function deleteAlert(int $alertId): bool
    {
        return Alert::findOrFail($alertId)->delete();
    }
}
