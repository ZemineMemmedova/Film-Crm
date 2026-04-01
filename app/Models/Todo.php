<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Todo extends Model
{
    // 'status' mütləq bura əlavə olunmalıdır
    protected $fillable = [
        'user_id', 
        'title', 
        'description', 
        'priority', 
        'status', // Bura əlavə edildi
        'is_completed', 
        'due_date'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}