<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\Region
 *
 * @property int $id
 * @property string $name
 * @property string|null $description
 * @property float $latitude
 * @property float $longitude
 * @property array|null $boundaries
 * @property string $climate_zone
 * @property float|null $avg_rainfall
 * @property float|null $avg_temperature
 * @property float|null $soil_ph_min
 * @property float|null $soil_ph_max
 * @property string|null $soil_type
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\RegionCommodityRecommendation> $recommendations
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Region newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Region newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Region query()
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereAvgRainfall($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereAvgTemperature($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereBoundaries($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereClimateZone($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereLatitude($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereLongitude($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereSoilPhMax($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereSoilPhMin($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereSoilType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Region whereUpdatedAt($value)

 * 
 * @mixin \Eloquent
 */
class Region extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'description',
        'latitude',
        'longitude',
        'boundaries',
        'climate_zone',
        'avg_rainfall',
        'avg_temperature',
        'soil_ph_min',
        'soil_ph_max',
        'soil_type',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'boundaries' => 'array',
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'avg_rainfall' => 'decimal:2',
        'avg_temperature' => 'decimal:2',
        'soil_ph_min' => 'decimal:2',
        'soil_ph_max' => 'decimal:2',
    ];

    /**
     * Get the commodity recommendations for this region.
     */
    public function recommendations(): HasMany
    {
        return $this->hasMany(RegionCommodityRecommendation::class);
    }
}