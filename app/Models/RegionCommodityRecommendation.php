<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\RegionCommodityRecommendation
 *
 * @property int $id
 * @property int $region_id
 * @property int $commodity_id
 * @property string $suitability_score
 * @property string $planting_season
 * @property string|null $regional_notes
 * @property float|null $expected_yield
 * @property string|null $yield_unit
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Region $region
 * @property-read \App\Models\Commodity $commodity
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation query()
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereCommodityId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereExpectedYield($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation wherePlantingSeason($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereRegionId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereRegionalNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereSuitabilityScore($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionCommodityRecommendation whereYieldUnit($value)

 * 
 * @mixin \Eloquent
 */
class RegionCommodityRecommendation extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'region_id',
        'commodity_id',
        'suitability_score',
        'planting_season',
        'regional_notes',
        'expected_yield',
        'yield_unit',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'expected_yield' => 'decimal:2',
    ];

    /**
     * Get the region that owns this recommendation.
     */
    public function region(): BelongsTo
    {
        return $this->belongsTo(Region::class);
    }

    /**
     * Get the commodity that owns this recommendation.
     */
    public function commodity(): BelongsTo
    {
        return $this->belongsTo(Commodity::class);
    }
}