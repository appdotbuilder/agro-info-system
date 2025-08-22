<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * App\Models\Pest
 *
 * @property int $id
 * @property string $name
 * @property string|null $scientific_name
 * @property string $type
 * @property string|null $description
 * @property string $symptoms
 * @property string|null $lifecycle
 * @property string $severity
 * @property string|null $image_url
 * @property array $host_crops
 * @property string|null $prevention_methods
 * @property string $control_methods
 * @property string|null $organic_control
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Pest newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Pest newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Pest query()
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereControlMethods($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereHostCrops($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereImageUrl($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereLifecycle($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereOrganicControl($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest wherePreventionMethods($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereScientificName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereSeverity($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereSymptoms($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pest whereUpdatedAt($value)

 * 
 * @mixin \Eloquent
 */
class Pest extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'scientific_name',
        'type',
        'description',
        'symptoms',
        'lifecycle',
        'severity',
        'image_url',
        'host_crops',
        'prevention_methods',
        'control_methods',
        'organic_control',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'host_crops' => 'array',
    ];
}