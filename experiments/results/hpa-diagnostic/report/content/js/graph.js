/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 73.0, "minX": 0.0, "maxY": 10006.0, "series": [{"data": [[0.0, 73.0], [0.1, 85.0], [0.2, 148.0], [0.3, 178.0], [0.4, 297.0], [0.5, 298.0], [0.6, 354.0], [0.7, 357.0], [0.8, 405.0], [0.9, 407.0], [1.0, 458.0], [1.1, 480.0], [1.2, 675.0], [1.3, 687.0], [1.4, 703.0], [1.5, 805.0], [1.6, 894.0], [1.7, 895.0], [1.8, 961.0], [1.9, 1062.0], [2.0, 1230.0], [2.1, 1242.0], [2.2, 1366.0], [2.3, 1379.0], [2.4, 1407.0], [2.5, 1409.0], [2.6, 1466.0], [2.7, 1467.0], [2.8, 1491.0], [2.9, 1515.0], [3.0, 1540.0], [3.1, 1546.0], [3.2, 1601.0], [3.3, 1610.0], [3.4, 1631.0], [3.5, 1660.0], [3.6, 1677.0], [3.7, 1679.0], [3.8, 1692.0], [3.9, 1694.0], [4.0, 1705.0], [4.1, 1711.0], [4.2, 1714.0], [4.3, 1715.0], [4.4, 1723.0], [4.5, 1731.0], [4.6, 1766.0], [4.7, 1774.0], [4.8, 1785.0], [4.9, 1798.0], [5.0, 1801.0], [5.1, 1805.0], [5.2, 1810.0], [5.3, 1818.0], [5.4, 1821.0], [5.5, 1840.0], [5.6, 1863.0], [5.7, 1868.0], [5.8, 1887.0], [5.9, 1892.0], [6.0, 1906.0], [6.1, 1909.0], [6.2, 1925.0], [6.3, 1925.0], [6.4, 1956.0], [6.5, 1958.0], [6.6, 1981.0], [6.7, 1985.0], [6.8, 1990.0], [6.9, 1996.0], [7.0, 2003.0], [7.1, 2008.0], [7.2, 2010.0], [7.3, 2020.0], [7.4, 2045.0], [7.5, 2051.0], [7.6, 2053.0], [7.7, 2055.0], [7.8, 2069.0], [7.9, 2078.0], [8.0, 2085.0], [8.1, 2086.0], [8.2, 2088.0], [8.3, 2090.0], [8.4, 2090.0], [8.5, 2092.0], [8.6, 2093.0], [8.7, 2096.0], [8.8, 2107.0], [8.9, 2108.0], [9.0, 2112.0], [9.1, 2112.0], [9.2, 2120.0], [9.3, 2184.0], [9.4, 2196.0], [9.5, 2197.0], [9.6, 2199.0], [9.7, 2208.0], [9.8, 2227.0], [9.9, 2238.0], [10.0, 2242.0], [10.1, 2273.0], [10.2, 2282.0], [10.3, 2289.0], [10.4, 2293.0], [10.5, 2295.0], [10.6, 2300.0], [10.7, 2303.0], [10.8, 2316.0], [10.9, 2322.0], [11.0, 2337.0], [11.1, 2338.0], [11.2, 2363.0], [11.3, 2376.0], [11.4, 2398.0], [11.5, 2399.0], [11.6, 2400.0], [11.7, 2401.0], [11.8, 2406.0], [11.9, 2407.0], [12.0, 2416.0], [12.1, 2420.0], [12.2, 2422.0], [12.3, 2423.0], [12.4, 2425.0], [12.5, 2428.0], [12.6, 2432.0], [12.7, 2434.0], [12.8, 2453.0], [12.9, 2459.0], [13.0, 2469.0], [13.1, 2474.0], [13.2, 2477.0], [13.3, 2479.0], [13.4, 2486.0], [13.5, 2487.0], [13.6, 2490.0], [13.7, 2493.0], [13.8, 2500.0], [13.9, 2504.0], [14.0, 2510.0], [14.1, 2512.0], [14.2, 2516.0], [14.3, 2519.0], [14.4, 2521.0], [14.5, 2531.0], [14.6, 2546.0], [14.7, 2547.0], [14.8, 2554.0], [14.9, 2555.0], [15.0, 2562.0], [15.1, 2574.0], [15.2, 2579.0], [15.3, 2587.0], [15.4, 2590.0], [15.5, 2590.0], [15.6, 2598.0], [15.7, 2598.0], [15.8, 2600.0], [15.9, 2602.0], [16.0, 2604.0], [16.1, 2605.0], [16.2, 2606.0], [16.3, 2609.0], [16.4, 2611.0], [16.5, 2612.0], [16.6, 2619.0], [16.7, 2619.0], [16.8, 2623.0], [16.9, 2625.0], [17.0, 2629.0], [17.1, 2641.0], [17.2, 2645.0], [17.3, 2647.0], [17.4, 2654.0], [17.5, 2666.0], [17.6, 2672.0], [17.7, 2675.0], [17.8, 2683.0], [17.9, 2684.0], [18.0, 2699.0], [18.1, 2700.0], [18.2, 2701.0], [18.3, 2701.0], [18.4, 2701.0], [18.5, 2702.0], [18.6, 2707.0], [18.7, 2708.0], [18.8, 2712.0], [18.9, 2719.0], [19.0, 2722.0], [19.1, 2722.0], [19.2, 2738.0], [19.3, 2738.0], [19.4, 2742.0], [19.5, 2748.0], [19.6, 2750.0], [19.7, 2757.0], [19.8, 2760.0], [19.9, 2766.0], [20.0, 2769.0], [20.1, 2776.0], [20.2, 2779.0], [20.3, 2781.0], [20.4, 2785.0], [20.5, 2788.0], [20.6, 2793.0], [20.7, 2793.0], [20.8, 2794.0], [20.9, 2794.0], [21.0, 2796.0], [21.1, 2796.0], [21.2, 2801.0], [21.3, 2801.0], [21.4, 2804.0], [21.5, 2804.0], [21.6, 2808.0], [21.7, 2810.0], [21.8, 2812.0], [21.9, 2826.0], [22.0, 2828.0], [22.1, 2829.0], [22.2, 2836.0], [22.3, 2838.0], [22.4, 2843.0], [22.5, 2856.0], [22.6, 2861.0], [22.7, 2867.0], [22.8, 2868.0], [22.9, 2869.0], [23.0, 2873.0], [23.1, 2876.0], [23.2, 2880.0], [23.3, 2880.0], [23.4, 2883.0], [23.5, 2883.0], [23.6, 2886.0], [23.7, 2894.0], [23.8, 2900.0], [23.9, 2900.0], [24.0, 2902.0], [24.1, 2902.0], [24.2, 2905.0], [24.3, 2907.0], [24.4, 2908.0], [24.5, 2910.0], [24.6, 2917.0], [24.7, 2918.0], [24.8, 2923.0], [24.9, 2925.0], [25.0, 2932.0], [25.1, 2940.0], [25.2, 2945.0], [25.3, 2947.0], [25.4, 2950.0], [25.5, 2961.0], [25.6, 2962.0], [25.7, 2970.0], [25.8, 2971.0], [25.9, 2973.0], [26.0, 2976.0], [26.1, 2984.0], [26.2, 2989.0], [26.3, 2991.0], [26.4, 2994.0], [26.5, 2995.0], [26.6, 2995.0], [26.7, 2997.0], [26.8, 2998.0], [26.9, 2999.0], [27.0, 3000.0], [27.1, 3004.0], [27.2, 3005.0], [27.3, 3007.0], [27.4, 3015.0], [27.5, 3018.0], [27.6, 3032.0], [27.7, 3043.0], [27.8, 3049.0], [27.9, 3050.0], [28.0, 3054.0], [28.1, 3062.0], [28.2, 3067.0], [28.3, 3071.0], [28.4, 3071.0], [28.5, 3075.0], [28.6, 3079.0], [28.7, 3084.0], [28.8, 3087.0], [28.9, 3088.0], [29.0, 3088.0], [29.1, 3092.0], [29.2, 3092.0], [29.3, 3094.0], [29.4, 3095.0], [29.5, 3096.0], [29.6, 3096.0], [29.7, 3099.0], [29.8, 3101.0], [29.9, 3105.0], [30.0, 3106.0], [30.1, 3109.0], [30.2, 3109.0], [30.3, 3116.0], [30.4, 3116.0], [30.5, 3118.0], [30.6, 3120.0], [30.7, 3134.0], [30.8, 3135.0], [30.9, 3144.0], [31.0, 3149.0], [31.1, 3166.0], [31.2, 3170.0], [31.3, 3176.0], [31.4, 3178.0], [31.5, 3186.0], [31.6, 3186.0], [31.7, 3187.0], [31.8, 3188.0], [31.9, 3189.0], [32.0, 3190.0], [32.1, 3199.0], [32.2, 3206.0], [32.3, 3214.0], [32.4, 3219.0], [32.5, 3228.0], [32.6, 3235.0], [32.7, 3238.0], [32.8, 3248.0], [32.9, 3255.0], [33.0, 3257.0], [33.1, 3265.0], [33.2, 3273.0], [33.3, 3278.0], [33.4, 3280.0], [33.5, 3281.0], [33.6, 3284.0], [33.7, 3288.0], [33.8, 3289.0], [33.9, 3294.0], [34.0, 3296.0], [34.1, 3298.0], [34.2, 3299.0], [34.3, 3300.0], [34.4, 3301.0], [34.5, 3302.0], [34.6, 3303.0], [34.7, 3305.0], [34.8, 3307.0], [34.9, 3312.0], [35.0, 3313.0], [35.1, 3317.0], [35.2, 3317.0], [35.3, 3321.0], [35.4, 3321.0], [35.5, 3324.0], [35.6, 3326.0], [35.7, 3330.0], [35.8, 3337.0], [35.9, 3343.0], [36.0, 3344.0], [36.1, 3349.0], [36.2, 3350.0], [36.3, 3359.0], [36.4, 3367.0], [36.5, 3374.0], [36.6, 3374.0], [36.7, 3379.0], [36.8, 3379.0], [36.9, 3382.0], [37.0, 3383.0], [37.1, 3384.0], [37.2, 3386.0], [37.3, 3389.0], [37.4, 3389.0], [37.5, 3394.0], [37.6, 3395.0], [37.7, 3396.0], [37.8, 3396.0], [37.9, 3397.0], [38.0, 3398.0], [38.1, 3400.0], [38.2, 3401.0], [38.3, 3404.0], [38.4, 3405.0], [38.5, 3406.0], [38.6, 3406.0], [38.7, 3407.0], [38.8, 3410.0], [38.9, 3415.0], [39.0, 3417.0], [39.1, 3419.0], [39.2, 3425.0], [39.3, 3430.0], [39.4, 3431.0], [39.5, 3453.0], [39.6, 3456.0], [39.7, 3459.0], [39.8, 3459.0], [39.9, 3473.0], [40.0, 3473.0], [40.1, 3485.0], [40.2, 3486.0], [40.3, 3488.0], [40.4, 3489.0], [40.5, 3492.0], [40.6, 3492.0], [40.7, 3494.0], [40.8, 3495.0], [40.9, 3496.0], [41.0, 3497.0], [41.1, 3498.0], [41.2, 3498.0], [41.3, 3504.0], [41.4, 3509.0], [41.5, 3514.0], [41.6, 3515.0], [41.7, 3518.0], [41.8, 3522.0], [41.9, 3525.0], [42.0, 3525.0], [42.1, 3527.0], [42.2, 3527.0], [42.3, 3533.0], [42.4, 3553.0], [42.5, 3559.0], [42.6, 3578.0], [42.7, 3578.0], [42.8, 3579.0], [42.9, 3581.0], [43.0, 3583.0], [43.1, 3594.0], [43.2, 3596.0], [43.3, 3600.0], [43.4, 3600.0], [43.5, 3601.0], [43.6, 3601.0], [43.7, 3608.0], [43.8, 3609.0], [43.9, 3612.0], [44.0, 3614.0], [44.1, 3616.0], [44.2, 3617.0], [44.3, 3622.0], [44.4, 3622.0], [44.5, 3629.0], [44.6, 3629.0], [44.7, 3637.0], [44.8, 3662.0], [44.9, 3663.0], [45.0, 3663.0], [45.1, 3668.0], [45.2, 3675.0], [45.3, 3676.0], [45.4, 3679.0], [45.5, 3681.0], [45.6, 3683.0], [45.7, 3686.0], [45.8, 3686.0], [45.9, 3693.0], [46.0, 3694.0], [46.1, 3697.0], [46.2, 3698.0], [46.3, 3699.0], [46.4, 3701.0], [46.5, 3704.0], [46.6, 3705.0], [46.7, 3714.0], [46.8, 3715.0], [46.9, 3719.0], [47.0, 3721.0], [47.1, 3736.0], [47.2, 3737.0], [47.3, 3737.0], [47.4, 3737.0], [47.5, 3747.0], [47.6, 3749.0], [47.7, 3756.0], [47.8, 3761.0], [47.9, 3764.0], [48.0, 3767.0], [48.1, 3769.0], [48.2, 3772.0], [48.3, 3778.0], [48.4, 3778.0], [48.5, 3782.0], [48.6, 3791.0], [48.7, 3792.0], [48.8, 3795.0], [48.9, 3796.0], [49.0, 3796.0], [49.1, 3798.0], [49.2, 3801.0], [49.3, 3803.0], [49.4, 3803.0], [49.5, 3805.0], [49.6, 3806.0], [49.7, 3812.0], [49.8, 3815.0], [49.9, 3816.0], [50.0, 3816.0], [50.1, 3819.0], [50.2, 3821.0], [50.3, 3823.0], [50.4, 3827.0], [50.5, 3829.0], [50.6, 3841.0], [50.7, 3841.0], [50.8, 3867.0], [50.9, 3880.0], [51.0, 3884.0], [51.1, 3885.0], [51.2, 3892.0], [51.3, 3893.0], [51.4, 3895.0], [51.5, 3895.0], [51.6, 3897.0], [51.7, 3901.0], [51.8, 3903.0], [51.9, 3906.0], [52.0, 3910.0], [52.1, 3912.0], [52.2, 3913.0], [52.3, 3915.0], [52.4, 3917.0], [52.5, 3920.0], [52.6, 3921.0], [52.7, 3922.0], [52.8, 3930.0], [52.9, 3938.0], [53.0, 3972.0], [53.1, 3975.0], [53.2, 3983.0], [53.3, 3985.0], [53.4, 3992.0], [53.5, 3994.0], [53.6, 3996.0], [53.7, 3999.0], [53.8, 3999.0], [53.9, 4000.0], [54.0, 4001.0], [54.1, 4004.0], [54.2, 4004.0], [54.3, 4007.0], [54.4, 4016.0], [54.5, 4017.0], [54.6, 4027.0], [54.7, 4033.0], [54.8, 4045.0], [54.9, 4048.0], [55.0, 4062.0], [55.1, 4065.0], [55.2, 4068.0], [55.3, 4069.0], [55.4, 4072.0], [55.5, 4075.0], [55.6, 4078.0], [55.7, 4083.0], [55.8, 4086.0], [55.9, 4088.0], [56.0, 4089.0], [56.1, 4091.0], [56.2, 4095.0], [56.3, 4103.0], [56.4, 4105.0], [56.5, 4106.0], [56.6, 4109.0], [56.7, 4109.0], [56.8, 4121.0], [56.9, 4122.0], [57.0, 4129.0], [57.1, 4147.0], [57.2, 4150.0], [57.3, 4151.0], [57.4, 4163.0], [57.5, 4165.0], [57.6, 4173.0], [57.7, 4175.0], [57.8, 4178.0], [57.9, 4178.0], [58.0, 4179.0], [58.1, 4185.0], [58.2, 4188.0], [58.3, 4190.0], [58.4, 4194.0], [58.5, 4194.0], [58.6, 4194.0], [58.7, 4195.0], [58.8, 4199.0], [58.9, 4199.0], [59.0, 4201.0], [59.1, 4201.0], [59.2, 4204.0], [59.3, 4206.0], [59.4, 4208.0], [59.5, 4211.0], [59.6, 4215.0], [59.7, 4226.0], [59.8, 4243.0], [59.9, 4247.0], [60.0, 4255.0], [60.1, 4260.0], [60.2, 4264.0], [60.3, 4266.0], [60.4, 4270.0], [60.5, 4273.0], [60.6, 4289.0], [60.7, 4293.0], [60.8, 4295.0], [60.9, 4297.0], [61.0, 4299.0], [61.1, 4301.0], [61.2, 4306.0], [61.3, 4306.0], [61.4, 4307.0], [61.5, 4308.0], [61.6, 4309.0], [61.7, 4310.0], [61.8, 4313.0], [61.9, 4315.0], [62.0, 4318.0], [62.1, 4326.0], [62.2, 4333.0], [62.3, 4336.0], [62.4, 4343.0], [62.5, 4345.0], [62.6, 4355.0], [62.7, 4361.0], [62.8, 4366.0], [62.9, 4369.0], [63.0, 4372.0], [63.1, 4373.0], [63.2, 4377.0], [63.3, 4378.0], [63.4, 4382.0], [63.5, 4384.0], [63.6, 4388.0], [63.7, 4395.0], [63.8, 4395.0], [63.9, 4398.0], [64.0, 4399.0], [64.1, 4401.0], [64.2, 4404.0], [64.3, 4405.0], [64.4, 4408.0], [64.5, 4408.0], [64.6, 4411.0], [64.7, 4414.0], [64.8, 4415.0], [64.9, 4422.0], [65.0, 4429.0], [65.1, 4431.0], [65.2, 4438.0], [65.3, 4441.0], [65.4, 4459.0], [65.5, 4459.0], [65.6, 4473.0], [65.7, 4473.0], [65.8, 4480.0], [65.9, 4485.0], [66.0, 4488.0], [66.1, 4489.0], [66.2, 4491.0], [66.3, 4493.0], [66.4, 4494.0], [66.5, 4494.0], [66.6, 4496.0], [66.7, 4497.0], [66.8, 4499.0], [66.9, 4500.0], [67.0, 4501.0], [67.1, 4502.0], [67.2, 4503.0], [67.3, 4503.0], [67.4, 4504.0], [67.5, 4505.0], [67.6, 4508.0], [67.7, 4509.0], [67.8, 4511.0], [67.9, 4511.0], [68.0, 4513.0], [68.1, 4514.0], [68.2, 4522.0], [68.3, 4524.0], [68.4, 4527.0], [68.5, 4528.0], [68.6, 4531.0], [68.7, 4559.0], [68.8, 4570.0], [68.9, 4578.0], [69.0, 4581.0], [69.1, 4584.0], [69.2, 4592.0], [69.3, 4593.0], [69.4, 4599.0], [69.5, 4600.0], [69.6, 4609.0], [69.7, 4609.0], [69.8, 4611.0], [69.9, 4611.0], [70.0, 4615.0], [70.1, 4615.0], [70.2, 4621.0], [70.3, 4621.0], [70.4, 4636.0], [70.5, 4637.0], [70.6, 4643.0], [70.7, 4660.0], [70.8, 4667.0], [70.9, 4673.0], [71.0, 4683.0], [71.1, 4684.0], [71.2, 4693.0], [71.3, 4696.0], [71.4, 4697.0], [71.5, 4698.0], [71.6, 4700.0], [71.7, 4700.0], [71.8, 4701.0], [71.9, 4704.0], [72.0, 4705.0], [72.1, 4705.0], [72.2, 4707.0], [72.3, 4709.0], [72.4, 4712.0], [72.5, 4713.0], [72.6, 4718.0], [72.7, 4722.0], [72.8, 4728.0], [72.9, 4732.0], [73.0, 4745.0], [73.1, 4755.0], [73.2, 4760.0], [73.3, 4764.0], [73.4, 4768.0], [73.5, 4775.0], [73.6, 4777.0], [73.7, 4778.0], [73.8, 4782.0], [73.9, 4783.0], [74.0, 4787.0], [74.1, 4788.0], [74.2, 4790.0], [74.3, 4791.0], [74.4, 4794.0], [74.5, 4795.0], [74.6, 4798.0], [74.7, 4800.0], [74.8, 4800.0], [74.9, 4803.0], [75.0, 4805.0], [75.1, 4810.0], [75.2, 4811.0], [75.3, 4814.0], [75.4, 4816.0], [75.5, 4829.0], [75.6, 4833.0], [75.7, 4860.0], [75.8, 4861.0], [75.9, 4872.0], [76.0, 4881.0], [76.1, 4882.0], [76.2, 4883.0], [76.3, 4887.0], [76.4, 4893.0], [76.5, 4893.0], [76.6, 4894.0], [76.7, 4899.0], [76.8, 4900.0], [76.9, 4903.0], [77.0, 4904.0], [77.1, 4905.0], [77.2, 4905.0], [77.3, 4907.0], [77.4, 4916.0], [77.5, 4922.0], [77.6, 4925.0], [77.7, 4957.0], [77.8, 4961.0], [77.9, 4973.0], [78.0, 4978.0], [78.1, 4986.0], [78.2, 4988.0], [78.3, 4995.0], [78.4, 5008.0], [78.5, 5009.0], [78.6, 5014.0], [78.7, 5019.0], [78.8, 5020.0], [78.9, 5021.0], [79.0, 5028.0], [79.1, 5042.0], [79.2, 5048.0], [79.3, 5056.0], [79.4, 5061.0], [79.5, 5073.0], [79.6, 5075.0], [79.7, 5076.0], [79.8, 5076.0], [79.9, 5087.0], [80.0, 5088.0], [80.1, 5090.0], [80.2, 5092.0], [80.3, 5099.0], [80.4, 5099.0], [80.5, 5105.0], [80.6, 5109.0], [80.7, 5114.0], [80.8, 5115.0], [80.9, 5120.0], [81.0, 5129.0], [81.1, 5143.0], [81.2, 5143.0], [81.3, 5154.0], [81.4, 5160.0], [81.5, 5172.0], [81.6, 5178.0], [81.7, 5194.0], [81.8, 5195.0], [81.9, 5196.0], [82.0, 5197.0], [82.1, 5200.0], [82.2, 5203.0], [82.3, 5210.0], [82.4, 5210.0], [82.5, 5224.0], [82.6, 5226.0], [82.7, 5233.0], [82.8, 5243.0], [82.9, 5269.0], [83.0, 5278.0], [83.1, 5288.0], [83.2, 5288.0], [83.3, 5297.0], [83.4, 5300.0], [83.5, 5302.0], [83.6, 5303.0], [83.7, 5310.0], [83.8, 5325.0], [83.9, 5339.0], [84.0, 5360.0], [84.1, 5371.0], [84.2, 5378.0], [84.3, 5387.0], [84.4, 5388.0], [84.5, 5389.0], [84.6, 5394.0], [84.7, 5398.0], [84.8, 5400.0], [84.9, 5405.0], [85.0, 5406.0], [85.1, 5408.0], [85.2, 5412.0], [85.3, 5414.0], [85.4, 5415.0], [85.5, 5416.0], [85.6, 5420.0], [85.7, 5434.0], [85.8, 5450.0], [85.9, 5477.0], [86.0, 5483.0], [86.1, 5488.0], [86.2, 5492.0], [86.3, 5493.0], [86.4, 5494.0], [86.5, 5502.0], [86.6, 5507.0], [86.7, 5518.0], [86.8, 5521.0], [86.9, 5540.0], [87.0, 5567.0], [87.1, 5573.0], [87.2, 5574.0], [87.3, 5581.0], [87.4, 5586.0], [87.5, 5588.0], [87.6, 5593.0], [87.7, 5596.0], [87.8, 5602.0], [87.9, 5605.0], [88.0, 5628.0], [88.1, 5645.0], [88.2, 5678.0], [88.3, 5710.0], [88.4, 5720.0], [88.5, 5778.0], [88.6, 5784.0], [88.7, 5785.0], [88.8, 5798.0], [88.9, 5799.0], [89.0, 5800.0], [89.1, 5806.0], [89.2, 5868.0], [89.3, 5891.0], [89.4, 5891.0], [89.5, 5899.0], [89.6, 5902.0], [89.7, 5914.0], [89.8, 5915.0], [89.9, 5933.0], [90.0, 5939.0], [90.1, 5966.0], [90.2, 5975.0], [90.3, 5990.0], [90.4, 5991.0], [90.5, 5993.0], [90.6, 5994.0], [90.7, 6000.0], [90.8, 6000.0], [90.9, 6005.0], [91.0, 6013.0], [91.1, 6019.0], [91.2, 6021.0], [91.3, 6034.0], [91.4, 6037.0], [91.5, 6068.0], [91.6, 6068.0], [91.7, 6072.0], [91.8, 6079.0], [91.9, 6101.0], [92.0, 6103.0], [92.1, 6109.0], [92.2, 6109.0], [92.3, 6121.0], [92.4, 6136.0], [92.5, 6143.0], [92.6, 6167.0], [92.7, 6190.0], [92.8, 6198.0], [92.9, 6200.0], [93.0, 6202.0], [93.1, 6233.0], [93.2, 6280.0], [93.3, 6308.0], [93.4, 6309.0], [93.5, 6340.0], [93.6, 6355.0], [93.7, 6396.0], [93.8, 6397.0], [93.9, 6478.0], [94.0, 6494.0], [94.1, 6545.0], [94.2, 6566.0], [94.3, 6599.0], [94.4, 6603.0], [94.5, 6610.0], [94.6, 6610.0], [94.7, 6662.0], [94.8, 6668.0], [94.9, 6697.0], [95.0, 6697.0], [95.1, 6699.0], [95.2, 6704.0], [95.3, 6717.0], [95.4, 6783.0], [95.5, 6807.0], [95.6, 6808.0], [95.7, 6822.0], [95.8, 6824.0], [95.9, 6879.0], [96.0, 6881.0], [96.1, 6886.0], [96.2, 6932.0], [96.3, 6974.0], [96.4, 6982.0], [96.5, 6988.0], [96.6, 7023.0], [96.7, 7094.0], [96.8, 7109.0], [96.9, 7167.0], [97.0, 7170.0], [97.1, 7300.0], [97.2, 7380.0], [97.3, 7388.0], [97.4, 7394.0], [97.5, 7625.0], [97.6, 7661.0], [97.7, 7731.0], [97.8, 7781.0], [97.9, 7798.0], [98.0, 7800.0], [98.1, 7808.0], [98.2, 7813.0], [98.3, 7883.0], [98.4, 7918.0], [98.5, 7957.0], [98.6, 7983.0], [98.7, 8173.0], [98.8, 8180.0], [98.9, 8288.0], [99.0, 8417.0], [99.1, 8451.0], [99.2, 8507.0], [99.3, 8608.0], [99.4, 8611.0], [99.5, 8730.0], [99.6, 8800.0], [99.7, 9094.0], [99.8, 9154.0], [99.9, 9397.0], [100.0, 10006.0]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 57.0, "series": [{"data": [[0.0, 2.0], [600.0, 3.0], [700.0, 1.0], [800.0, 4.0], [900.0, 2.0], [1000.0, 1.0], [1200.0, 3.0], [1300.0, 4.0], [1400.0, 7.0], [1500.0, 5.0], [1600.0, 11.0], [1700.0, 16.0], [1800.0, 15.0], [1900.0, 15.0], [2000.0, 26.0], [2100.0, 14.0], [2300.0, 15.0], [2200.0, 14.0], [2400.0, 33.0], [2500.0, 29.0], [2600.0, 35.0], [2700.0, 47.0], [2800.0, 39.0], [2900.0, 48.0], [3000.0, 42.0], [3100.0, 36.0], [3300.0, 57.0], [3200.0, 32.0], [3400.0, 47.0], [3500.0, 31.0], [3700.0, 42.0], [3600.0, 46.0], [3800.0, 38.0], [3900.0, 33.0], [4000.0, 36.0], [4200.0, 31.0], [4100.0, 41.0], [4300.0, 45.0], [4500.0, 39.0], [4600.0, 32.0], [4400.0, 42.0], [4700.0, 46.0], [4800.0, 32.0], [4900.0, 24.0], [5100.0, 25.0], [5000.0, 31.0], [5200.0, 19.0], [5300.0, 21.0], [5400.0, 26.0], [5500.0, 19.0], [5600.0, 8.0], [5800.0, 9.0], [5700.0, 10.0], [6000.0, 18.0], [6100.0, 14.0], [5900.0, 17.0], [6300.0, 8.0], [6200.0, 7.0], [6500.0, 5.0], [6600.0, 12.0], [6400.0, 3.0], [6800.0, 11.0], [6700.0, 4.0], [6900.0, 6.0], [7000.0, 3.0], [7100.0, 4.0], [7200.0, 1.0], [7300.0, 5.0], [7500.0, 1.0], [7600.0, 3.0], [7700.0, 4.0], [7800.0, 6.0], [7900.0, 4.0], [8100.0, 2.0], [8000.0, 1.0], [8400.0, 3.0], [8600.0, 3.0], [8500.0, 2.0], [8200.0, 2.0], [8700.0, 1.0], [9100.0, 1.0], [9000.0, 1.0], [8800.0, 2.0], [9300.0, 2.0], [10000.0, 1.0], [100.0, 3.0], [200.0, 4.0], [300.0, 3.0], [400.0, 5.0], [500.0, 1.0]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 10000.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 17.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 1459.0, "series": [{"data": [[0.0, 17.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 26.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 1459.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 8.490196078431374, "minX": 1.79838114E12, "maxY": 20.0, "series": [{"data": [[1.79838132E12, 20.0], [1.79838144E12, 19.382838283828384], [1.79838114E12, 8.490196078431374], [1.79838126E12, 20.0], [1.79838138E12, 20.0], [1.7983812E12, 19.916967509025273]], "isOverall": false, "label": "Stable Traffic Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838144E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 245.25, "minX": 1.0, "maxY": 6033.0, "series": [{"data": [[2.0, 245.25], [8.0, 2873.3333333333335], [9.0, 4804.0], [10.0, 2378.0], [11.0, 2693.0], [3.0, 1439.0], [12.0, 5412.0], [13.0, 2583.5], [14.0, 2736.4], [15.0, 2561.25], [1.0, 1234.0], [4.0, 1572.5], [16.0, 2334.285714285714], [17.0, 3530.0], [18.0, 2910.0], [19.0, 2467.2], [5.0, 1586.5000000000002], [20.0, 4072.0689655172364], [6.0, 6033.0], [7.0, 1562.5714285714284]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}, {"data": [[19.46937416777629, 3973.1198402130453]], "isOverall": false, "label": "Send Request to Flask App-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 20.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 103.7, "minX": 1.79838114E12, "maxY": 1226.55, "series": [{"data": [[1.79838132E12, 1226.55], [1.79838144E12, 1116.05], [1.79838114E12, 187.85], [1.79838126E12, 865.5833333333334], [1.79838138E12, 1116.05], [1.7983812E12, 1020.2833333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838132E12, 677.1], [1.79838144E12, 616.1], [1.79838114E12, 103.7], [1.79838126E12, 477.8333333333333], [1.79838138E12, 616.1], [1.7983812E12, 563.2333333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838144E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 1025.941176470588, "minX": 1.79838114E12, "maxY": 5133.378723404255, "series": [{"data": [[1.79838132E12, 3647.501501501498], [1.79838144E12, 3780.86798679868], [1.79838114E12, 1025.941176470588], [1.79838126E12, 5133.378723404255], [1.79838138E12, 3943.105610561056], [1.7983812E12, 4165.9819494584835]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838144E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 1025.4509803921567, "minX": 1.79838114E12, "maxY": 5133.102127659577, "series": [{"data": [[1.79838132E12, 3647.291291291292], [1.79838144E12, 3780.6072607260717], [1.79838114E12, 1025.4509803921567], [1.79838126E12, 5133.102127659577], [1.79838138E12, 3942.867986798681], [1.7983812E12, 4165.675090252708]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838144E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.7656765676567655, "minX": 1.79838114E12, "maxY": 1.6862745098039216, "series": [{"data": [[1.79838132E12, 1.3813813813813816], [1.79838144E12, 0.7656765676567655], [1.79838114E12, 1.6862745098039216], [1.79838126E12, 1.1361702127659579], [1.79838138E12, 1.1089108910891101], [1.7983812E12, 1.2202166064981959]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838144E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 73.0, "minX": 1.79838114E12, "maxY": 10006.0, "series": [{"data": [[1.79838132E12, 7813.0], [1.79838144E12, 7800.0], [1.79838114E12, 2088.0], [1.79838126E12, 9394.0], [1.79838138E12, 10006.0], [1.7983812E12, 7731.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838132E12, 1660.0], [1.79838144E12, 1062.0], [1.79838114E12, 73.0], [1.79838126E12, 2617.0], [1.79838138E12, 1467.0], [1.7983812E12, 1489.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838132E12, 5367.600000000001], [1.79838144E12, 5280.400000000001], [1.79838114E12, 1854.4], [1.79838126E12, 7100.0], [1.79838138E12, 5891.0], [1.7983812E12, 5738.400000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838132E12, 7649.42000000001], [1.79838144E12, 6697.0], [1.79838114E12, 2088.0], [1.79838126E12, 8958.519999999993], [1.79838138E12, 9082.399999999994], [1.7983812E12, 7157.559999999984]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838132E12, 3400.0], [1.79838144E12, 3668.0], [1.79838114E12, 895.0], [1.79838126E12, 4833.0], [1.79838138E12, 3737.0], [1.7983812E12, 4179.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838132E12, 6125.5], [1.79838144E12, 6014.400000000001], [1.79838114E12, 2051.8], [1.79838126E12, 7890.0], [1.79838138E12, 7770.600000000001], [1.7983812E12, 6173.599999999998]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838144E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 2208.0, "minX": 1.0, "maxY": 4845.0, "series": [{"data": [[8.0, 3307.5], [2.0, 4672.0], [9.0, 2715.0], [10.0, 3433.0], [11.0, 3684.0], [12.0, 2902.5], [3.0, 4722.0], [13.0, 2208.0], [14.0, 2573.5], [4.0, 3800.0], [1.0, 4845.0], [5.0, 4243.0], [6.0, 4308.0], [7.0, 3598.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 14.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 2208.0, "minX": 1.0, "maxY": 4844.0, "series": [{"data": [[8.0, 3307.5], [2.0, 4671.5], [9.0, 2714.5], [10.0, 3432.0], [11.0, 3683.0], [12.0, 2902.5], [3.0, 4722.0], [13.0, 2208.0], [14.0, 2573.5], [4.0, 3799.5], [1.0, 4844.0], [5.0, 4243.0], [6.0, 4308.0], [7.0, 3597.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 14.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 1.1166666666666667, "minX": 1.79838114E12, "maxY": 5.55, "series": [{"data": [[1.79838132E12, 5.55], [1.79838144E12, 4.716666666666667], [1.79838114E12, 1.1166666666666667], [1.79838126E12, 3.9166666666666665], [1.79838138E12, 5.05], [1.7983812E12, 4.683333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838144E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.85, "minX": 1.79838114E12, "maxY": 5.55, "series": [{"data": [[1.79838132E12, 5.55], [1.79838144E12, 5.05], [1.79838114E12, 0.85], [1.79838126E12, 3.9166666666666665], [1.79838138E12, 5.05], [1.7983812E12, 4.616666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838144E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.85, "minX": 1.79838114E12, "maxY": 5.55, "series": [{"data": [[1.79838132E12, 5.55], [1.79838144E12, 5.05], [1.79838114E12, 0.85], [1.79838126E12, 3.9166666666666665], [1.79838138E12, 5.05], [1.7983812E12, 4.616666666666666]], "isOverall": false, "label": "Send Request to Flask App-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838144E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.85, "minX": 1.79838114E12, "maxY": 5.55, "series": [{"data": [[1.79838132E12, 5.55], [1.79838144E12, 5.05], [1.79838114E12, 0.85], [1.79838126E12, 3.9166666666666665], [1.79838138E12, 5.05], [1.7983812E12, 4.616666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838144E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

