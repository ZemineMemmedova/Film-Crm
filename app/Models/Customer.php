<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    // Bazada hansı sütunlara məlumat yazmağa icazə verildiyini bura qeyd edirik
    protected $fillable = [
        'name',
        'email',
        'phone',
    ];
    public function services() {
    return $this->belongsToMany(Service::class)->withTimestamps();
}
}