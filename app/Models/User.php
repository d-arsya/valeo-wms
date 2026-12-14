<?php

namespace App\Models;

use App\Enums\UserRole;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\TwoFactorAuthenticatable;
use Spatie\Permission\Traits\HasRoles;

#[Fillable(['name', 'username', 'email', 'password', 'role', 'email_verified_at'])]
#[Hidden(['password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, HasRoles, Notifiable, TwoFactorAuthenticatable;

    protected string $guard_name = 'web';

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'two_factor_confirmed_at' => 'datetime',
            'role' => UserRole::class,
        ];
    }

    public function isAdmin(): bool
    {
        return $this->hasAnyRole(['Admin', 'Staff Gudang']) || $this->role === UserRole::ADMIN;
    }

    public function isTechnician(): bool
    {
        return $this->hasAnyRole(['Teknisi', 'Line Leader']) || $this->role === UserRole::TECHNICIAN;
    }

    public function canManageStock(): bool
    {
        return $this->isAdmin() || $this->isTechnician();
    }

    public function canManageMasterData(): bool
    {
        return $this->isAdmin();
    }

    public function canViewReports(): bool
    {
        return $this->canManageStock() || $this->hasRole('Manager');
    }

    public function activityLogs()
    {
        return $this->hasMany(ActivityLog::class);
    }
}
