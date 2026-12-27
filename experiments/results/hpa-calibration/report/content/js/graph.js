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
        data: {"result": {"minY": 63.0, "minX": 0.0, "maxY": 14789.0, "series": [{"data": [[0.0, 63.0], [0.1, 108.0], [0.2, 163.0], [0.3, 205.0], [0.4, 206.0], [0.5, 313.0], [0.6, 338.0], [0.7, 413.0], [0.8, 425.0], [0.9, 472.0], [1.0, 510.0], [1.1, 511.0], [1.2, 655.0], [1.3, 659.0], [1.4, 800.0], [1.5, 985.0], [1.6, 1104.0], [1.7, 1202.0], [1.8, 1290.0], [1.9, 1419.0], [2.0, 1475.0], [2.1, 1567.0], [2.2, 1588.0], [2.3, 1643.0], [2.4, 1679.0], [2.5, 1686.0], [2.6, 1712.0], [2.7, 1725.0], [2.8, 1746.0], [2.9, 1747.0], [3.0, 1750.0], [3.1, 1795.0], [3.2, 1834.0], [3.3, 1852.0], [3.4, 1855.0], [3.5, 1895.0], [3.6, 1897.0], [3.7, 1901.0], [3.8, 1903.0], [3.9, 1908.0], [4.0, 1923.0], [4.1, 1938.0], [4.2, 1956.0], [4.3, 1964.0], [4.4, 1992.0], [4.5, 2008.0], [4.6, 2030.0], [4.7, 2039.0], [4.8, 2040.0], [4.9, 2044.0], [5.0, 2045.0], [5.1, 2047.0], [5.2, 2050.0], [5.3, 2061.0], [5.4, 2074.0], [5.5, 2082.0], [5.6, 2088.0], [5.7, 2095.0], [5.8, 2097.0], [5.9, 2100.0], [6.0, 2103.0], [6.1, 2107.0], [6.2, 2109.0], [6.3, 2115.0], [6.4, 2127.0], [6.5, 2139.0], [6.6, 2147.0], [6.7, 2148.0], [6.8, 2154.0], [6.9, 2163.0], [7.0, 2183.0], [7.1, 2190.0], [7.2, 2190.0], [7.3, 2200.0], [7.4, 2200.0], [7.5, 2205.0], [7.6, 2210.0], [7.7, 2224.0], [7.8, 2234.0], [7.9, 2239.0], [8.0, 2258.0], [8.1, 2263.0], [8.2, 2275.0], [8.3, 2279.0], [8.4, 2281.0], [8.5, 2283.0], [8.6, 2287.0], [8.7, 2289.0], [8.8, 2289.0], [8.9, 2293.0], [9.0, 2293.0], [9.1, 2296.0], [9.2, 2297.0], [9.3, 2298.0], [9.4, 2298.0], [9.5, 2302.0], [9.6, 2305.0], [9.7, 2306.0], [9.8, 2310.0], [9.9, 2312.0], [10.0, 2313.0], [10.1, 2318.0], [10.2, 2322.0], [10.3, 2335.0], [10.4, 2337.0], [10.5, 2337.0], [10.6, 2340.0], [10.7, 2345.0], [10.8, 2348.0], [10.9, 2348.0], [11.0, 2351.0], [11.1, 2352.0], [11.2, 2355.0], [11.3, 2355.0], [11.4, 2357.0], [11.5, 2361.0], [11.6, 2361.0], [11.7, 2368.0], [11.8, 2370.0], [11.9, 2375.0], [12.0, 2391.0], [12.1, 2399.0], [12.2, 2403.0], [12.3, 2406.0], [12.4, 2410.0], [12.5, 2410.0], [12.6, 2419.0], [12.7, 2426.0], [12.8, 2437.0], [12.9, 2439.0], [13.0, 2442.0], [13.1, 2452.0], [13.2, 2458.0], [13.3, 2475.0], [13.4, 2478.0], [13.5, 2486.0], [13.6, 2490.0], [13.7, 2490.0], [13.8, 2493.0], [13.9, 2494.0], [14.0, 2495.0], [14.1, 2497.0], [14.2, 2501.0], [14.3, 2501.0], [14.4, 2501.0], [14.5, 2504.0], [14.6, 2505.0], [14.7, 2510.0], [14.8, 2511.0], [14.9, 2516.0], [15.0, 2521.0], [15.1, 2526.0], [15.2, 2531.0], [15.3, 2538.0], [15.4, 2541.0], [15.5, 2545.0], [15.6, 2550.0], [15.7, 2550.0], [15.8, 2553.0], [15.9, 2553.0], [16.0, 2557.0], [16.1, 2560.0], [16.2, 2565.0], [16.3, 2567.0], [16.4, 2583.0], [16.5, 2584.0], [16.6, 2599.0], [16.7, 2600.0], [16.8, 2610.0], [16.9, 2613.0], [17.0, 2616.0], [17.1, 2623.0], [17.2, 2624.0], [17.3, 2632.0], [17.4, 2638.0], [17.5, 2640.0], [17.6, 2644.0], [17.7, 2647.0], [17.8, 2648.0], [17.9, 2648.0], [18.0, 2651.0], [18.1, 2651.0], [18.2, 2656.0], [18.3, 2657.0], [18.4, 2660.0], [18.5, 2660.0], [18.6, 2661.0], [18.7, 2670.0], [18.8, 2673.0], [18.9, 2685.0], [19.0, 2686.0], [19.1, 2688.0], [19.2, 2690.0], [19.3, 2691.0], [19.4, 2700.0], [19.5, 2700.0], [19.6, 2705.0], [19.7, 2705.0], [19.8, 2709.0], [19.9, 2712.0], [20.0, 2713.0], [20.1, 2715.0], [20.2, 2734.0], [20.3, 2744.0], [20.4, 2748.0], [20.5, 2751.0], [20.6, 2752.0], [20.7, 2754.0], [20.8, 2759.0], [20.9, 2760.0], [21.0, 2763.0], [21.1, 2766.0], [21.2, 2771.0], [21.3, 2772.0], [21.4, 2782.0], [21.5, 2783.0], [21.6, 2784.0], [21.7, 2789.0], [21.8, 2789.0], [21.9, 2793.0], [22.0, 2799.0], [22.1, 2802.0], [22.2, 2804.0], [22.3, 2809.0], [22.4, 2814.0], [22.5, 2815.0], [22.6, 2817.0], [22.7, 2817.0], [22.8, 2820.0], [22.9, 2822.0], [23.0, 2832.0], [23.1, 2838.0], [23.2, 2844.0], [23.3, 2849.0], [23.4, 2855.0], [23.5, 2858.0], [23.6, 2860.0], [23.7, 2863.0], [23.8, 2866.0], [23.9, 2867.0], [24.0, 2868.0], [24.1, 2871.0], [24.2, 2878.0], [24.3, 2879.0], [24.4, 2880.0], [24.5, 2890.0], [24.6, 2894.0], [24.7, 2899.0], [24.8, 2901.0], [24.9, 2905.0], [25.0, 2906.0], [25.1, 2907.0], [25.2, 2911.0], [25.3, 2912.0], [25.4, 2924.0], [25.5, 2926.0], [25.6, 2934.0], [25.7, 2943.0], [25.8, 2944.0], [25.9, 2958.0], [26.0, 2960.0], [26.1, 2983.0], [26.2, 2985.0], [26.3, 2987.0], [26.4, 2988.0], [26.5, 2988.0], [26.6, 2993.0], [26.7, 2996.0], [26.8, 3003.0], [26.9, 3004.0], [27.0, 3017.0], [27.1, 3026.0], [27.2, 3030.0], [27.3, 3033.0], [27.4, 3043.0], [27.5, 3047.0], [27.6, 3050.0], [27.7, 3058.0], [27.8, 3060.0], [27.9, 3070.0], [28.0, 3079.0], [28.1, 3083.0], [28.2, 3088.0], [28.3, 3088.0], [28.4, 3101.0], [28.5, 3102.0], [28.6, 3102.0], [28.7, 3103.0], [28.8, 3104.0], [28.9, 3105.0], [29.0, 3109.0], [29.1, 3122.0], [29.2, 3131.0], [29.3, 3138.0], [29.4, 3145.0], [29.5, 3145.0], [29.6, 3152.0], [29.7, 3152.0], [29.8, 3157.0], [29.9, 3160.0], [30.0, 3160.0], [30.1, 3162.0], [30.2, 3176.0], [30.3, 3183.0], [30.4, 3184.0], [30.5, 3195.0], [30.6, 3196.0], [30.7, 3200.0], [30.8, 3203.0], [30.9, 3204.0], [31.0, 3207.0], [31.1, 3212.0], [31.2, 3221.0], [31.3, 3239.0], [31.4, 3243.0], [31.5, 3244.0], [31.6, 3254.0], [31.7, 3257.0], [31.8, 3258.0], [31.9, 3260.0], [32.0, 3260.0], [32.1, 3264.0], [32.2, 3271.0], [32.3, 3273.0], [32.4, 3282.0], [32.5, 3284.0], [32.6, 3292.0], [32.7, 3295.0], [32.8, 3299.0], [32.9, 3299.0], [33.0, 3299.0], [33.1, 3303.0], [33.2, 3303.0], [33.3, 3313.0], [33.4, 3321.0], [33.5, 3333.0], [33.6, 3339.0], [33.7, 3340.0], [33.8, 3342.0], [33.9, 3351.0], [34.0, 3360.0], [34.1, 3362.0], [34.2, 3370.0], [34.3, 3372.0], [34.4, 3372.0], [34.5, 3382.0], [34.6, 3383.0], [34.7, 3386.0], [34.8, 3387.0], [34.9, 3390.0], [35.0, 3390.0], [35.1, 3391.0], [35.2, 3393.0], [35.3, 3394.0], [35.4, 3397.0], [35.5, 3398.0], [35.6, 3400.0], [35.7, 3403.0], [35.8, 3404.0], [35.9, 3409.0], [36.0, 3409.0], [36.1, 3425.0], [36.2, 3432.0], [36.3, 3434.0], [36.4, 3437.0], [36.5, 3441.0], [36.6, 3444.0], [36.7, 3447.0], [36.8, 3451.0], [36.9, 3451.0], [37.0, 3454.0], [37.1, 3467.0], [37.2, 3468.0], [37.3, 3471.0], [37.4, 3481.0], [37.5, 3483.0], [37.6, 3485.0], [37.7, 3489.0], [37.8, 3492.0], [37.9, 3493.0], [38.0, 3498.0], [38.1, 3498.0], [38.2, 3499.0], [38.3, 3501.0], [38.4, 3504.0], [38.5, 3510.0], [38.6, 3511.0], [38.7, 3516.0], [38.8, 3516.0], [38.9, 3525.0], [39.0, 3528.0], [39.1, 3531.0], [39.2, 3533.0], [39.3, 3538.0], [39.4, 3539.0], [39.5, 3542.0], [39.6, 3552.0], [39.7, 3557.0], [39.8, 3562.0], [39.9, 3574.0], [40.0, 3576.0], [40.1, 3577.0], [40.2, 3582.0], [40.3, 3584.0], [40.4, 3589.0], [40.5, 3599.0], [40.6, 3600.0], [40.7, 3601.0], [40.8, 3601.0], [40.9, 3605.0], [41.0, 3612.0], [41.1, 3613.0], [41.2, 3617.0], [41.3, 3619.0], [41.4, 3625.0], [41.5, 3635.0], [41.6, 3638.0], [41.7, 3639.0], [41.8, 3639.0], [41.9, 3644.0], [42.0, 3647.0], [42.1, 3651.0], [42.2, 3654.0], [42.3, 3654.0], [42.4, 3659.0], [42.5, 3661.0], [42.6, 3666.0], [42.7, 3677.0], [42.8, 3684.0], [42.9, 3686.0], [43.0, 3689.0], [43.1, 3692.0], [43.2, 3698.0], [43.3, 3700.0], [43.4, 3700.0], [43.5, 3702.0], [43.6, 3704.0], [43.7, 3705.0], [43.8, 3705.0], [43.9, 3705.0], [44.0, 3711.0], [44.1, 3711.0], [44.2, 3715.0], [44.3, 3715.0], [44.4, 3715.0], [44.5, 3716.0], [44.6, 3718.0], [44.7, 3727.0], [44.8, 3727.0], [44.9, 3732.0], [45.0, 3736.0], [45.1, 3738.0], [45.2, 3743.0], [45.3, 3746.0], [45.4, 3756.0], [45.5, 3758.0], [45.6, 3767.0], [45.7, 3767.0], [45.8, 3768.0], [45.9, 3772.0], [46.0, 3772.0], [46.1, 3779.0], [46.2, 3788.0], [46.3, 3790.0], [46.4, 3793.0], [46.5, 3794.0], [46.6, 3798.0], [46.7, 3806.0], [46.8, 3821.0], [46.9, 3824.0], [47.0, 3834.0], [47.1, 3835.0], [47.2, 3844.0], [47.3, 3848.0], [47.4, 3850.0], [47.5, 3854.0], [47.6, 3855.0], [47.7, 3857.0], [47.8, 3861.0], [47.9, 3863.0], [48.0, 3876.0], [48.1, 3880.0], [48.2, 3884.0], [48.3, 3893.0], [48.4, 3904.0], [48.5, 3904.0], [48.6, 3909.0], [48.7, 3912.0], [48.8, 3914.0], [48.9, 3916.0], [49.0, 3916.0], [49.1, 3917.0], [49.2, 3930.0], [49.3, 3932.0], [49.4, 3939.0], [49.5, 3940.0], [49.6, 3943.0], [49.7, 3948.0], [49.8, 3951.0], [49.9, 3956.0], [50.0, 3961.0], [50.1, 3967.0], [50.2, 3969.0], [50.3, 3972.0], [50.4, 3974.0], [50.5, 3989.0], [50.6, 3990.0], [50.7, 3992.0], [50.8, 3993.0], [50.9, 3993.0], [51.0, 3994.0], [51.1, 3994.0], [51.2, 3999.0], [51.3, 4000.0], [51.4, 4003.0], [51.5, 4010.0], [51.6, 4010.0], [51.7, 4018.0], [51.8, 4022.0], [51.9, 4035.0], [52.0, 4036.0], [52.1, 4038.0], [52.2, 4039.0], [52.3, 4043.0], [52.4, 4044.0], [52.5, 4048.0], [52.6, 4057.0], [52.7, 4060.0], [52.8, 4063.0], [52.9, 4065.0], [53.0, 4075.0], [53.1, 4083.0], [53.2, 4085.0], [53.3, 4093.0], [53.4, 4093.0], [53.5, 4095.0], [53.6, 4097.0], [53.7, 4099.0], [53.8, 4101.0], [53.9, 4106.0], [54.0, 4106.0], [54.1, 4109.0], [54.2, 4113.0], [54.3, 4118.0], [54.4, 4122.0], [54.5, 4125.0], [54.6, 4133.0], [54.7, 4136.0], [54.8, 4137.0], [54.9, 4139.0], [55.0, 4140.0], [55.1, 4144.0], [55.2, 4150.0], [55.3, 4151.0], [55.4, 4155.0], [55.5, 4155.0], [55.6, 4170.0], [55.7, 4173.0], [55.8, 4173.0], [55.9, 4188.0], [56.0, 4192.0], [56.1, 4197.0], [56.2, 4197.0], [56.3, 4204.0], [56.4, 4206.0], [56.5, 4209.0], [56.6, 4214.0], [56.7, 4219.0], [56.8, 4222.0], [56.9, 4232.0], [57.0, 4241.0], [57.1, 4243.0], [57.2, 4244.0], [57.3, 4260.0], [57.4, 4261.0], [57.5, 4263.0], [57.6, 4263.0], [57.7, 4271.0], [57.8, 4272.0], [57.9, 4276.0], [58.0, 4289.0], [58.1, 4295.0], [58.2, 4296.0], [58.3, 4296.0], [58.4, 4299.0], [58.5, 4300.0], [58.6, 4300.0], [58.7, 4310.0], [58.8, 4311.0], [58.9, 4318.0], [59.0, 4319.0], [59.1, 4323.0], [59.2, 4323.0], [59.3, 4328.0], [59.4, 4331.0], [59.5, 4332.0], [59.6, 4336.0], [59.7, 4337.0], [59.8, 4342.0], [59.9, 4344.0], [60.0, 4362.0], [60.1, 4363.0], [60.2, 4365.0], [60.3, 4372.0], [60.4, 4376.0], [60.5, 4378.0], [60.6, 4384.0], [60.7, 4392.0], [60.8, 4393.0], [60.9, 4394.0], [61.0, 4396.0], [61.1, 4396.0], [61.2, 4398.0], [61.3, 4399.0], [61.4, 4400.0], [61.5, 4402.0], [61.6, 4404.0], [61.7, 4407.0], [61.8, 4409.0], [61.9, 4422.0], [62.0, 4422.0], [62.1, 4425.0], [62.2, 4434.0], [62.3, 4437.0], [62.4, 4440.0], [62.5, 4444.0], [62.6, 4453.0], [62.7, 4462.0], [62.8, 4472.0], [62.9, 4480.0], [63.0, 4484.0], [63.1, 4491.0], [63.2, 4494.0], [63.3, 4494.0], [63.4, 4496.0], [63.5, 4498.0], [63.6, 4499.0], [63.7, 4502.0], [63.8, 4506.0], [63.9, 4508.0], [64.0, 4508.0], [64.1, 4510.0], [64.2, 4511.0], [64.3, 4513.0], [64.4, 4518.0], [64.5, 4531.0], [64.6, 4534.0], [64.7, 4540.0], [64.8, 4542.0], [64.9, 4543.0], [65.0, 4547.0], [65.1, 4551.0], [65.2, 4561.0], [65.3, 4568.0], [65.4, 4580.0], [65.5, 4582.0], [65.6, 4586.0], [65.7, 4590.0], [65.8, 4591.0], [65.9, 4596.0], [66.0, 4599.0], [66.1, 4602.0], [66.2, 4602.0], [66.3, 4607.0], [66.4, 4610.0], [66.5, 4613.0], [66.6, 4613.0], [66.7, 4619.0], [66.8, 4627.0], [66.9, 4628.0], [67.0, 4632.0], [67.1, 4633.0], [67.2, 4644.0], [67.3, 4650.0], [67.4, 4652.0], [67.5, 4666.0], [67.6, 4669.0], [67.7, 4675.0], [67.8, 4676.0], [67.9, 4677.0], [68.0, 4684.0], [68.1, 4685.0], [68.2, 4687.0], [68.3, 4693.0], [68.4, 4696.0], [68.5, 4696.0], [68.6, 4696.0], [68.7, 4699.0], [68.8, 4700.0], [68.9, 4700.0], [69.0, 4702.0], [69.1, 4707.0], [69.2, 4708.0], [69.3, 4711.0], [69.4, 4714.0], [69.5, 4722.0], [69.6, 4748.0], [69.7, 4749.0], [69.8, 4754.0], [69.9, 4755.0], [70.0, 4755.0], [70.1, 4756.0], [70.2, 4768.0], [70.3, 4772.0], [70.4, 4776.0], [70.5, 4781.0], [70.6, 4782.0], [70.7, 4786.0], [70.8, 4787.0], [70.9, 4789.0], [71.0, 4792.0], [71.1, 4795.0], [71.2, 4799.0], [71.3, 4799.0], [71.4, 4800.0], [71.5, 4803.0], [71.6, 4803.0], [71.7, 4805.0], [71.8, 4806.0], [71.9, 4823.0], [72.0, 4824.0], [72.1, 4837.0], [72.2, 4840.0], [72.3, 4844.0], [72.4, 4850.0], [72.5, 4851.0], [72.6, 4867.0], [72.7, 4878.0], [72.8, 4884.0], [72.9, 4887.0], [73.0, 4889.0], [73.1, 4895.0], [73.2, 4898.0], [73.3, 4900.0], [73.4, 4904.0], [73.5, 4915.0], [73.6, 4917.0], [73.7, 4925.0], [73.8, 4941.0], [73.9, 4948.0], [74.0, 4957.0], [74.1, 4961.0], [74.2, 4965.0], [74.3, 4972.0], [74.4, 4986.0], [74.5, 4998.0], [74.6, 5000.0], [74.7, 5000.0], [74.8, 5003.0], [74.9, 5004.0], [75.0, 5008.0], [75.1, 5016.0], [75.2, 5024.0], [75.3, 5033.0], [75.4, 5039.0], [75.5, 5040.0], [75.6, 5046.0], [75.7, 5049.0], [75.8, 5059.0], [75.9, 5072.0], [76.0, 5077.0], [76.1, 5086.0], [76.2, 5090.0], [76.3, 5095.0], [76.4, 5097.0], [76.5, 5099.0], [76.6, 5100.0], [76.7, 5105.0], [76.8, 5105.0], [76.9, 5109.0], [77.0, 5123.0], [77.1, 5125.0], [77.2, 5131.0], [77.3, 5139.0], [77.4, 5141.0], [77.5, 5157.0], [77.6, 5159.0], [77.7, 5169.0], [77.8, 5173.0], [77.9, 5176.0], [78.0, 5189.0], [78.1, 5190.0], [78.2, 5199.0], [78.3, 5205.0], [78.4, 5208.0], [78.5, 5210.0], [78.6, 5212.0], [78.7, 5213.0], [78.8, 5215.0], [78.9, 5221.0], [79.0, 5224.0], [79.1, 5253.0], [79.2, 5254.0], [79.3, 5255.0], [79.4, 5261.0], [79.5, 5261.0], [79.6, 5269.0], [79.7, 5271.0], [79.8, 5284.0], [79.9, 5288.0], [80.0, 5294.0], [80.1, 5296.0], [80.2, 5297.0], [80.3, 5304.0], [80.4, 5305.0], [80.5, 5316.0], [80.6, 5320.0], [80.7, 5334.0], [80.8, 5338.0], [80.9, 5342.0], [81.0, 5343.0], [81.1, 5349.0], [81.2, 5351.0], [81.3, 5352.0], [81.4, 5368.0], [81.5, 5369.0], [81.6, 5371.0], [81.7, 5388.0], [81.8, 5388.0], [81.9, 5394.0], [82.0, 5399.0], [82.1, 5401.0], [82.2, 5401.0], [82.3, 5405.0], [82.4, 5419.0], [82.5, 5420.0], [82.6, 5437.0], [82.7, 5441.0], [82.8, 5446.0], [82.9, 5446.0], [83.0, 5453.0], [83.1, 5461.0], [83.2, 5461.0], [83.3, 5469.0], [83.4, 5474.0], [83.5, 5494.0], [83.6, 5497.0], [83.7, 5498.0], [83.8, 5500.0], [83.9, 5500.0], [84.0, 5503.0], [84.1, 5516.0], [84.2, 5533.0], [84.3, 5541.0], [84.4, 5545.0], [84.5, 5574.0], [84.6, 5575.0], [84.7, 5586.0], [84.8, 5590.0], [84.9, 5596.0], [85.0, 5598.0], [85.1, 5602.0], [85.2, 5665.0], [85.3, 5687.0], [85.4, 5696.0], [85.5, 5697.0], [85.6, 5707.0], [85.7, 5708.0], [85.8, 5710.0], [85.9, 5712.0], [86.0, 5733.0], [86.1, 5738.0], [86.2, 5751.0], [86.3, 5794.0], [86.4, 5800.0], [86.5, 5801.0], [86.6, 5802.0], [86.7, 5804.0], [86.8, 5809.0], [86.9, 5814.0], [87.0, 5836.0], [87.1, 5838.0], [87.2, 5841.0], [87.3, 5850.0], [87.4, 5858.0], [87.5, 5861.0], [87.6, 5862.0], [87.7, 5869.0], [87.8, 5873.0], [87.9, 5877.0], [88.0, 5880.0], [88.1, 5885.0], [88.2, 5894.0], [88.3, 5908.0], [88.4, 5916.0], [88.5, 5921.0], [88.6, 5934.0], [88.7, 5954.0], [88.8, 5962.0], [88.9, 5995.0], [89.0, 5996.0], [89.1, 6000.0], [89.2, 6001.0], [89.3, 6003.0], [89.4, 6013.0], [89.5, 6023.0], [89.6, 6032.0], [89.7, 6040.0], [89.8, 6044.0], [89.9, 6051.0], [90.0, 6094.0], [90.1, 6104.0], [90.2, 6107.0], [90.3, 6131.0], [90.4, 6142.0], [90.5, 6167.0], [90.6, 6175.0], [90.7, 6180.0], [90.8, 6200.0], [90.9, 6212.0], [91.0, 6215.0], [91.1, 6229.0], [91.2, 6240.0], [91.3, 6249.0], [91.4, 6260.0], [91.5, 6266.0], [91.6, 6266.0], [91.7, 6303.0], [91.8, 6304.0], [91.9, 6342.0], [92.0, 6356.0], [92.1, 6397.0], [92.2, 6402.0], [92.3, 6417.0], [92.4, 6429.0], [92.5, 6436.0], [92.6, 6438.0], [92.7, 6445.0], [92.8, 6456.0], [92.9, 6470.0], [93.0, 6488.0], [93.1, 6506.0], [93.2, 6506.0], [93.3, 6523.0], [93.4, 6536.0], [93.5, 6581.0], [93.6, 6598.0], [93.7, 6599.0], [93.8, 6607.0], [93.9, 6632.0], [94.0, 6678.0], [94.1, 6701.0], [94.2, 6757.0], [94.3, 6760.0], [94.4, 6772.0], [94.5, 6789.0], [94.6, 6802.0], [94.7, 6816.0], [94.8, 6829.0], [94.9, 6848.0], [95.0, 6879.0], [95.1, 6887.0], [95.2, 6933.0], [95.3, 6948.0], [95.4, 7000.0], [95.5, 7003.0], [95.6, 7063.0], [95.7, 7099.0], [95.8, 7110.0], [95.9, 7149.0], [96.0, 7156.0], [96.1, 7295.0], [96.2, 7305.0], [96.3, 7396.0], [96.4, 7406.0], [96.5, 7419.0], [96.6, 7482.0], [96.7, 7513.0], [96.8, 7536.0], [96.9, 7566.0], [97.0, 7597.0], [97.1, 7660.0], [97.2, 7663.0], [97.3, 7883.0], [97.4, 7914.0], [97.5, 7950.0], [97.6, 7998.0], [97.7, 8202.0], [97.8, 8291.0], [97.9, 8298.0], [98.0, 8439.0], [98.1, 8511.0], [98.2, 8848.0], [98.3, 9262.0], [98.4, 9423.0], [98.5, 9678.0], [98.6, 9689.0], [98.7, 9892.0], [98.8, 10433.0], [98.9, 11165.0], [99.0, 11257.0], [99.1, 12070.0], [99.2, 12138.0], [99.3, 12286.0], [99.4, 12974.0], [99.5, 13178.0], [99.6, 13406.0], [99.7, 13787.0], [99.8, 14380.0], [99.9, 14572.0]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 48.0, "series": [{"data": [[0.0, 1.0], [100.0, 3.0], [200.0, 3.0], [300.0, 3.0], [400.0, 4.0], [500.0, 2.0], [600.0, 3.0], [700.0, 1.0], [800.0, 1.0], [900.0, 1.0], [1100.0, 2.0], [1200.0, 2.0], [1400.0, 4.0], [1500.0, 2.0], [1600.0, 5.0], [1700.0, 8.0], [1800.0, 7.0], [1900.0, 12.0], [2000.0, 20.0], [2100.0, 20.0], [2200.0, 31.0], [2300.0, 39.0], [2400.0, 28.0], [2500.0, 36.0], [2600.0, 39.0], [2700.0, 38.0], [2800.0, 39.0], [2900.0, 28.0], [3000.0, 24.0], [3100.0, 33.0], [3300.0, 37.0], [3200.0, 33.0], [3400.0, 38.0], [3500.0, 33.0], [3600.0, 39.0], [3700.0, 48.0], [3800.0, 25.0], [3900.0, 41.0], [4000.0, 36.0], [4300.0, 42.0], [4200.0, 31.0], [4100.0, 36.0], [4400.0, 32.0], [4600.0, 39.0], [4500.0, 34.0], [4800.0, 28.0], [4700.0, 37.0], [4900.0, 18.0], [5000.0, 28.0], [5100.0, 25.0], [5200.0, 28.0], [5300.0, 26.0], [5400.0, 25.0], [5600.0, 7.0], [5500.0, 18.0], [5800.0, 27.0], [5700.0, 12.0], [6000.0, 14.0], [6100.0, 10.0], [5900.0, 12.0], [6200.0, 13.0], [6300.0, 7.0], [6600.0, 5.0], [6500.0, 9.0], [6400.0, 13.0], [6800.0, 9.0], [6700.0, 7.0], [6900.0, 3.0], [7100.0, 5.0], [7000.0, 5.0], [7400.0, 4.0], [7300.0, 3.0], [7200.0, 1.0], [7600.0, 3.0], [7500.0, 6.0], [7900.0, 4.0], [7800.0, 1.0], [8000.0, 1.0], [8200.0, 3.0], [8500.0, 2.0], [8300.0, 1.0], [8400.0, 1.0], [8800.0, 1.0], [9200.0, 2.0], [9400.0, 1.0], [9600.0, 2.0], [9700.0, 1.0], [9800.0, 1.0], [10400.0, 1.0], [11200.0, 1.0], [10800.0, 1.0], [11100.0, 1.0], [12200.0, 1.0], [11800.0, 1.0], [12100.0, 1.0], [12000.0, 1.0], [12900.0, 2.0], [13100.0, 1.0], [13200.0, 1.0], [13400.0, 1.0], [13700.0, 1.0], [14200.0, 1.0], [14300.0, 1.0], [14500.0, 1.0], [14700.0, 1.0]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 14700.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 14.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 1400.0, "series": [{"data": [[0.0, 14.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 16.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 1400.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 4.925925925925926, "minX": 1.79838018E12, "maxY": 20.0, "series": [{"data": [[1.79838036E12, 20.0], [1.79838018E12, 4.925925925925926], [1.79838048E12, 19.297397769516728], [1.7983803E12, 20.0], [1.79838042E12, 20.0], [1.79838024E12, 19.682997118155612]], "isOverall": false, "label": "Stable Traffic Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838048E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 389.0, "minX": 1.0, "maxY": 6816.0, "series": [{"data": [[2.0, 1105.4], [8.0, 1982.5], [9.0, 6816.0], [10.0, 6705.0], [11.0, 2847.6666666666665], [3.0, 892.0], [12.0, 2845.166666666667], [13.0, 3536.5], [14.0, 3069.6], [15.0, 2721.75], [1.0, 991.6666666666666], [4.0, 389.0], [16.0, 2587.4], [17.0, 3977.5], [18.0, 4378.5], [19.0, 3275.5], [5.0, 2056.4285714285716], [20.0, 4234.906754772395], [6.0, 1727.5], [7.0, 1974.3333333333333]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}, {"data": [[19.506293706293686, 4148.276223776227]], "isOverall": false, "label": "Send Request to Flask App-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 20.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 54.9, "minX": 1.79838018E12, "maxY": 1278.1166666666666, "series": [{"data": [[1.79838036E12, 950.3], [1.79838018E12, 99.45], [1.79838048E12, 990.8166666666667], [1.7983803E12, 1053.4333333333334], [1.79838042E12, 895.05], [1.79838024E12, 1278.1166666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838036E12, 524.6], [1.79838018E12, 54.9], [1.79838048E12, 546.9666666666667], [1.7983803E12, 581.5333333333333], [1.79838042E12, 494.1], [1.79838024E12, 705.5666666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838048E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 624.4814814814814, "minX": 1.79838018E12, "maxY": 4838.172839506175, "series": [{"data": [[1.79838036E12, 4715.3449612403065], [1.79838018E12, 624.4814814814814], [1.79838048E12, 4366.847583643121], [1.7983803E12, 4208.167832167832], [1.79838042E12, 4838.172839506175], [1.79838024E12, 3298.9077809798287]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838048E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 623.8888888888889, "minX": 1.79838018E12, "maxY": 4837.958847736625, "series": [{"data": [[1.79838036E12, 4714.965116279069], [1.79838018E12, 623.8888888888889], [1.79838048E12, 4366.635687732339], [1.7983803E12, 4207.91958041958], [1.79838042E12, 4837.958847736625], [1.79838024E12, 3298.6340057636894]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838048E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.8312757201646088, "minX": 1.79838018E12, "maxY": 4.162790697674421, "series": [{"data": [[1.79838036E12, 4.162790697674421], [1.79838018E12, 2.1111111111111116], [1.79838048E12, 0.9516728624535317], [1.7983803E12, 1.0979020979020968], [1.79838042E12, 0.8312757201646088], [1.79838024E12, 1.1123919308357346]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838048E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 63.0, "minX": 1.79838018E12, "maxY": 14789.0, "series": [{"data": [[1.79838036E12, 14789.0], [1.79838018E12, 2171.0], [1.79838048E12, 7461.0], [1.7983803E12, 8848.0], [1.79838042E12, 10433.0], [1.79838024E12, 8202.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838036E12, 1903.0], [1.79838018E12, 63.0], [1.79838048E12, 2163.0], [1.7983803E12, 1860.0], [1.79838042E12, 2039.0], [1.79838024E12, 1202.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838036E12, 6802.6], [1.79838018E12, 1439.1999999999998], [1.79838048E12, 5999.0], [1.7983803E12, 6277.400000000001], [1.79838042E12, 6918.2], [1.79838024E12, 5109.4]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838036E12, 14458.720000000005], [1.79838018E12, 2171.0], [1.79838048E12, 6903.000000000001], [1.7983803E12, 8371.21], [1.79838042E12, 9738.84], [1.79838024E12, 7236.879999999997]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838036E12, 3895.0], [1.79838018E12, 499.0], [1.79838048E12, 4318.0], [1.7983803E12, 4103.5], [1.79838042E12, 4590.0], [1.79838024E12, 2903.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838036E12, 12073.4], [1.79838018E12, 1937.7999999999988], [1.79838048E12, 6333.5], [1.7983803E12, 7041.999999999998], [1.79838042E12, 7672.199999999998], [1.79838024E12, 5872.799999999998]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838048E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 2522.0, "minX": 1.0, "maxY": 4916.0, "series": [{"data": [[1.0, 4916.0], [8.0, 2522.0], [4.0, 4525.0], [2.0, 4765.0], [9.0, 3767.0], [5.0, 4403.5], [10.0, 2772.0], [11.0, 2817.0], [6.0, 3729.5], [3.0, 4697.0], [12.0, 3575.5], [7.0, 3389.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 12.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 2521.5, "minX": 1.0, "maxY": 4916.0, "series": [{"data": [[1.0, 4916.0], [8.0, 2521.5], [4.0, 4524.5], [2.0, 4764.5], [9.0, 3766.0], [5.0, 4403.5], [10.0, 2772.0], [11.0, 2817.0], [6.0, 3729.5], [3.0, 4696.0], [12.0, 3575.5], [7.0, 3389.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 12.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.6333333333333333, "minX": 1.79838018E12, "maxY": 5.933333333333334, "series": [{"data": [[1.79838036E12, 4.3], [1.79838018E12, 0.6333333333333333], [1.79838048E12, 4.15], [1.7983803E12, 4.766666666666667], [1.79838042E12, 4.05], [1.79838024E12, 5.933333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838048E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.45, "minX": 1.79838018E12, "maxY": 5.783333333333333, "series": [{"data": [[1.79838036E12, 4.3], [1.79838018E12, 0.45], [1.79838048E12, 4.483333333333333], [1.7983803E12, 4.766666666666667], [1.79838042E12, 4.05], [1.79838024E12, 5.783333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838048E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.45, "minX": 1.79838018E12, "maxY": 5.783333333333333, "series": [{"data": [[1.79838036E12, 4.3], [1.79838018E12, 0.45], [1.79838048E12, 4.483333333333333], [1.7983803E12, 4.766666666666667], [1.79838042E12, 4.05], [1.79838024E12, 5.783333333333333]], "isOverall": false, "label": "Send Request to Flask App-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838048E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.45, "minX": 1.79838018E12, "maxY": 5.783333333333333, "series": [{"data": [[1.79838036E12, 4.3], [1.79838018E12, 0.45], [1.79838048E12, 4.483333333333333], [1.7983803E12, 4.766666666666667], [1.79838042E12, 4.05], [1.79838024E12, 5.783333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838048E12, "title": "Total Transactions Per Second"}},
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

