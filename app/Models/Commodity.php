<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\Commodity
 *
 * @property int $id
 * @property string $name
 * @property string|null $scientific_name
 * @property string|null $description
 * @property string $category
 * @property string|null $image_url
 * @property int|null $growing_season_days
 * @property float|null $water_requirement
 * @property float|null $ideal_temp_min
 * @property float|null $ideal_temp_max
 * @property float|null $ideal_ph_min
 * @property float|null $ideal_ph_max
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Variety> $varieties
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\RegionCommodityRecommendation> $recommendations
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity query()
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereCategory($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereGrowingSeasonDays($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereIdealPhMax($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereIdealPhMin($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereIdealTempMax($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereIdealTempMin($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereImageUrl($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereScientificName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Commodity whereWaterRequirement($value)

 * 
 * @mixin \Eloquent
 */
class Commodity extends Model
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
        'description',
        'category',
        'image_url',
        'growing_season_days',
        'water_requirement',
        'ideal_temp_min',
        'ideal_temp_max',
        'ideal_ph_min',
        'ideal_ph_max',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'water_requirement' => 'decimal:2',
        'ideal_temp_min' => 'decimal:2',
        'ideal_temp_max' => 'decimal:2',
        'ideal_ph_min' => 'decimal:2',
        'ideal_ph_max' => 'decimal:2',
        'growing_season_days' => 'integer',
    ];

    /**
     * Get the varieties for this commodity.
     */
    public function varieties(): HasMany
    {
        return $this->hasMany(Variety::class);
    }

    /**
     * Get the region recommendations for this commodity.
     */
    public function recommendations(): HasMany
    {
        return $this->hasMany(RegionCommodityRecommendation::class);
    }
}