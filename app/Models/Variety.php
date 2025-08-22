<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\Variety
 *
 * @property int $id
 * @property int $commodity_id
 * @property string $name
 * @property string|null $description
 * @property string|null $origin_country
 * @property int|null $maturity_days
 * @property string $yield_potential
 * @property string $disease_resistance
 * @property string $pest_resistance
 * @property string $drought_tolerance
 * @property string $heat_tolerance
 * @property array|null $special_traits
 * @property string|null $growing_tips
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Commodity $commodity
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Variety newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Variety newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Variety query()
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereCommodityId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereDiseaseResistance($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereDroughtTolerance($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereGrowingTips($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereHeatTolerance($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereMaturityDays($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereOriginCountry($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety wherePestResistance($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereSpecialTraits($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Variety whereYieldPotential($value)

 * 
 * @mixin \Eloquent
 */
class Variety extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'commodity_id',
        'name',
        'description',
        'origin_country',
        'maturity_days',
        'yield_potential',
        'disease_resistance',
        'pest_resistance',
        'drought_tolerance',
        'heat_tolerance',
        'special_traits',
        'growing_tips',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'special_traits' => 'array',
        'maturity_days' => 'integer',
    ];

    /**
     * Get the commodity that owns this variety.
     */
    public function commodity(): BelongsTo
    {
        return $this->belongsTo(Commodity::class);
    }
}