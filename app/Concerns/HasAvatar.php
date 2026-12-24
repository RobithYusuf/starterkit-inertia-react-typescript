<?php

namespace App\Concerns;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

/**
 * Stores the model's avatar on the public disk and cleans up files that are no longer used.
 *
 * @property string|null $avatar
 * @property-read string|null $avatar_url
 */
trait HasAvatar
{
    public static function bootHasAvatar(): void
    {
        static::deleted(function (self $model): void {
            $model->deleteAvatarFile($model->avatar);
        });
    }

    public function updateAvatar(UploadedFile $file): void
    {
        $previous = $this->avatar;
        $path = $file->store('avatars', 'public');

        if ($path === false) {
            throw new RuntimeException('The avatar could not be stored.');
        }

        $this->forceFill(['avatar' => $path])->save();
        $this->deleteAvatarFile($previous);
    }

    public function removeAvatar(): void
    {
        $previous = $this->avatar;

        $this->forceFill(['avatar' => null])->save();
        $this->deleteAvatarFile($previous);
    }

    /**
     * @return Attribute<string|null, never>
     */
    protected function avatarUrl(): Attribute
    {
        return Attribute::get(
            fn (): ?string => $this->avatar ? asset('storage/'.$this->avatar) : null,
        );
    }

    private function deleteAvatarFile(?string $path): void
    {
        if ($path) {
            Storage::disk('public')->delete($path);
        }
    }
}
