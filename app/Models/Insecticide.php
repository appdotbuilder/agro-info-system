<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * App\Models\Insecticide
 *
 * @property int $id
 * @property string $name
 * @property string $active_ingredient
 * @property string $type
 * @property string|null $brand
 * @property string|null $description
 * @property string $application_method
 * @property string $dosage_rate
 * @property int|null $preharvest_interval
 * @property string $toxicity_level
 * @property string $safety_precautions
 * @property array $target_pests
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide query()
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereActiveIngredient($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereApplicationMethod($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereBrand($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereDosageRate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide wherePreharvestInterval($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereSafetyPrecautions($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereTargetPests($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereToxicityLevel($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Insecticide whereUpdatedAt($value)

 * 
 * @mixin \Eloquent
 */
class Insecticide extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'active_ingredient',
        'type',
        'brand',
        'description',
        'application_method',
        'dosage_rate',
        'preharvest_interval',
        'toxicity_level',
        'safety_precautions',
        'target_pests',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'target_pests' => 'array',
        'preharvest_interval' => 'integer',
    ];
}