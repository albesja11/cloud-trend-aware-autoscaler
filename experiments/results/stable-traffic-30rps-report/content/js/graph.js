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
        data: {"result": {"minY": 3338.0, "minX": 0.0, "maxY": 40525.0, "series": [{"data": [[0.0, 3338.0], [0.1, 3338.0], [0.2, 3338.0], [0.3, 3338.0], [0.4, 3338.0], [0.5, 3338.0], [0.6, 6362.0], [0.7, 6362.0], [0.8, 6362.0], [0.9, 6362.0], [1.0, 6362.0], [1.1, 8789.0], [1.2, 8789.0], [1.3, 8789.0], [1.4, 8789.0], [1.5, 8789.0], [1.6, 8789.0], [1.7, 10746.0], [1.8, 10746.0], [1.9, 10746.0], [2.0, 10746.0], [2.1, 10746.0], [2.2, 12193.0], [2.3, 12193.0], [2.4, 12193.0], [2.5, 12193.0], [2.6, 12193.0], [2.7, 12193.0], [2.8, 13654.0], [2.9, 13654.0], [3.0, 13654.0], [3.1, 13654.0], [3.2, 13654.0], [3.3, 13660.0], [3.4, 13660.0], [3.5, 13660.0], [3.6, 13660.0], [3.7, 13660.0], [3.8, 13660.0], [3.9, 15865.0], [4.0, 15865.0], [4.1, 15865.0], [4.2, 15865.0], [4.3, 15865.0], [4.4, 16466.0], [4.5, 16466.0], [4.6, 16466.0], [4.7, 16466.0], [4.8, 16466.0], [4.9, 16466.0], [5.0, 17201.0], [5.1, 17201.0], [5.2, 17201.0], [5.3, 17201.0], [5.4, 17201.0], [5.5, 17446.0], [5.6, 17446.0], [5.7, 17446.0], [5.8, 17446.0], [5.9, 17446.0], [6.0, 17446.0], [6.1, 17575.0], [6.2, 17575.0], [6.3, 17575.0], [6.4, 17575.0], [6.5, 17575.0], [6.6, 17624.0], [6.7, 17624.0], [6.8, 17624.0], [6.9, 17624.0], [7.0, 17624.0], [7.1, 17624.0], [7.2, 17641.0], [7.3, 17641.0], [7.4, 17641.0], [7.5, 17641.0], [7.6, 17641.0], [7.7, 17694.0], [7.8, 17694.0], [7.9, 17694.0], [8.0, 17694.0], [8.1, 17694.0], [8.2, 17733.0], [8.3, 17733.0], [8.4, 17733.0], [8.5, 17733.0], [8.6, 17733.0], [8.7, 17733.0], [8.8, 17843.0], [8.9, 17843.0], [9.0, 17843.0], [9.1, 17843.0], [9.2, 17843.0], [9.3, 17928.0], [9.4, 17928.0], [9.5, 17928.0], [9.6, 17928.0], [9.7, 17928.0], [9.8, 17928.0], [9.9, 18098.0], [10.0, 18098.0], [10.1, 18098.0], [10.2, 18098.0], [10.3, 18098.0], [10.4, 18201.0], [10.5, 18201.0], [10.6, 18201.0], [10.7, 18201.0], [10.8, 18201.0], [10.9, 18201.0], [11.0, 18600.0], [11.1, 18600.0], [11.2, 18600.0], [11.3, 18600.0], [11.4, 18600.0], [11.5, 18609.0], [11.6, 18609.0], [11.7, 18609.0], [11.8, 18609.0], [11.9, 18609.0], [12.0, 18609.0], [12.1, 18694.0], [12.2, 18694.0], [12.3, 18694.0], [12.4, 18694.0], [12.5, 18694.0], [12.6, 18700.0], [12.7, 18700.0], [12.8, 18700.0], [12.9, 18700.0], [13.0, 18700.0], [13.1, 18700.0], [13.2, 18705.0], [13.3, 18705.0], [13.4, 18705.0], [13.5, 18705.0], [13.6, 18705.0], [13.7, 18750.0], [13.8, 18750.0], [13.9, 18750.0], [14.0, 18750.0], [14.1, 18750.0], [14.2, 18750.0], [14.3, 18764.0], [14.4, 18764.0], [14.5, 18764.0], [14.6, 18764.0], [14.7, 18764.0], [14.8, 18818.0], [14.9, 18818.0], [15.0, 18818.0], [15.1, 18818.0], [15.2, 18818.0], [15.3, 18818.0], [15.4, 18986.0], [15.5, 18986.0], [15.6, 18986.0], [15.7, 18986.0], [15.8, 18986.0], [15.9, 19044.0], [16.0, 19044.0], [16.1, 19044.0], [16.2, 19044.0], [16.3, 19044.0], [16.4, 19159.0], [16.5, 19159.0], [16.6, 19159.0], [16.7, 19159.0], [16.8, 19159.0], [16.9, 19159.0], [17.0, 19595.0], [17.1, 19595.0], [17.2, 19595.0], [17.3, 19595.0], [17.4, 19595.0], [17.5, 19657.0], [17.6, 19657.0], [17.7, 19657.0], [17.8, 19657.0], [17.9, 19657.0], [18.0, 19657.0], [18.1, 19859.0], [18.2, 19859.0], [18.3, 19859.0], [18.4, 19859.0], [18.5, 19859.0], [18.6, 19970.0], [18.7, 19970.0], [18.8, 19970.0], [18.9, 19970.0], [19.0, 19970.0], [19.1, 19970.0], [19.2, 20064.0], [19.3, 20064.0], [19.4, 20064.0], [19.5, 20064.0], [19.6, 20064.0], [19.7, 20090.0], [19.8, 20090.0], [19.9, 20090.0], [20.0, 20090.0], [20.1, 20090.0], [20.2, 20090.0], [20.3, 20116.0], [20.4, 20116.0], [20.5, 20116.0], [20.6, 20116.0], [20.7, 20116.0], [20.8, 20179.0], [20.9, 20179.0], [21.0, 20179.0], [21.1, 20179.0], [21.2, 20179.0], [21.3, 20179.0], [21.4, 20203.0], [21.5, 20203.0], [21.6, 20203.0], [21.7, 20203.0], [21.8, 20203.0], [21.9, 20288.0], [22.0, 20288.0], [22.1, 20288.0], [22.2, 20288.0], [22.3, 20288.0], [22.4, 20288.0], [22.5, 20289.0], [22.6, 20289.0], [22.7, 20289.0], [22.8, 20289.0], [22.9, 20289.0], [23.0, 20301.0], [23.1, 20301.0], [23.2, 20301.0], [23.3, 20301.0], [23.4, 20301.0], [23.5, 20385.0], [23.6, 20385.0], [23.7, 20385.0], [23.8, 20385.0], [23.9, 20385.0], [24.0, 20385.0], [24.1, 20450.0], [24.2, 20450.0], [24.3, 20450.0], [24.4, 20450.0], [24.5, 20450.0], [24.6, 20509.0], [24.7, 20509.0], [24.8, 20509.0], [24.9, 20509.0], [25.0, 20509.0], [25.1, 20509.0], [25.2, 20547.0], [25.3, 20547.0], [25.4, 20547.0], [25.5, 20547.0], [25.6, 20547.0], [25.7, 20594.0], [25.8, 20594.0], [25.9, 20594.0], [26.0, 20594.0], [26.1, 20594.0], [26.2, 20594.0], [26.3, 20601.0], [26.4, 20601.0], [26.5, 20601.0], [26.6, 20601.0], [26.7, 20601.0], [26.8, 20604.0], [26.9, 20604.0], [27.0, 20604.0], [27.1, 20604.0], [27.2, 20604.0], [27.3, 20604.0], [27.4, 20723.0], [27.5, 20723.0], [27.6, 20723.0], [27.7, 20723.0], [27.8, 20723.0], [27.9, 20776.0], [28.0, 20776.0], [28.1, 20776.0], [28.2, 20776.0], [28.3, 20776.0], [28.4, 20776.0], [28.5, 20793.0], [28.6, 20793.0], [28.7, 20793.0], [28.8, 20793.0], [28.9, 20793.0], [29.0, 20800.0], [29.1, 20800.0], [29.2, 20800.0], [29.3, 20800.0], [29.4, 20800.0], [29.5, 20800.0], [29.6, 20854.0], [29.7, 20854.0], [29.8, 20854.0], [29.9, 20854.0], [30.0, 20854.0], [30.1, 20905.0], [30.2, 20905.0], [30.3, 20905.0], [30.4, 20905.0], [30.5, 20905.0], [30.6, 20905.0], [30.7, 20998.0], [30.8, 20998.0], [30.9, 20998.0], [31.0, 20998.0], [31.1, 20998.0], [31.2, 21015.0], [31.3, 21015.0], [31.4, 21015.0], [31.5, 21015.0], [31.6, 21015.0], [31.7, 21093.0], [31.8, 21093.0], [31.9, 21093.0], [32.0, 21093.0], [32.1, 21093.0], [32.2, 21093.0], [32.3, 21108.0], [32.4, 21108.0], [32.5, 21108.0], [32.6, 21108.0], [32.7, 21108.0], [32.8, 21292.0], [32.9, 21292.0], [33.0, 21292.0], [33.1, 21292.0], [33.2, 21292.0], [33.3, 21292.0], [33.4, 21295.0], [33.5, 21295.0], [33.6, 21295.0], [33.7, 21295.0], [33.8, 21295.0], [33.9, 21398.0], [34.0, 21398.0], [34.1, 21398.0], [34.2, 21398.0], [34.3, 21398.0], [34.4, 21398.0], [34.5, 21568.0], [34.6, 21568.0], [34.7, 21568.0], [34.8, 21568.0], [34.9, 21568.0], [35.0, 21678.0], [35.1, 21678.0], [35.2, 21678.0], [35.3, 21678.0], [35.4, 21678.0], [35.5, 21678.0], [35.6, 21694.0], [35.7, 21694.0], [35.8, 21694.0], [35.9, 21694.0], [36.0, 21694.0], [36.1, 21734.0], [36.2, 21734.0], [36.3, 21734.0], [36.4, 21734.0], [36.5, 21734.0], [36.6, 21734.0], [36.7, 21749.0], [36.8, 21749.0], [36.9, 21749.0], [37.0, 21749.0], [37.1, 21749.0], [37.2, 21790.0], [37.3, 21790.0], [37.4, 21790.0], [37.5, 21790.0], [37.6, 21790.0], [37.7, 21790.0], [37.8, 21813.0], [37.9, 21813.0], [38.0, 21813.0], [38.1, 21813.0], [38.2, 21813.0], [38.3, 21860.0], [38.4, 21860.0], [38.5, 21860.0], [38.6, 21860.0], [38.7, 21860.0], [38.8, 21938.0], [38.9, 21938.0], [39.0, 21938.0], [39.1, 21938.0], [39.2, 21938.0], [39.3, 21938.0], [39.4, 21966.0], [39.5, 21966.0], [39.6, 21966.0], [39.7, 21966.0], [39.8, 21966.0], [39.9, 22059.0], [40.0, 22059.0], [40.1, 22059.0], [40.2, 22059.0], [40.3, 22059.0], [40.4, 22059.0], [40.5, 22099.0], [40.6, 22099.0], [40.7, 22099.0], [40.8, 22099.0], [40.9, 22099.0], [41.0, 22207.0], [41.1, 22207.0], [41.2, 22207.0], [41.3, 22207.0], [41.4, 22207.0], [41.5, 22207.0], [41.6, 22226.0], [41.7, 22226.0], [41.8, 22226.0], [41.9, 22226.0], [42.0, 22226.0], [42.1, 22259.0], [42.2, 22259.0], [42.3, 22259.0], [42.4, 22259.0], [42.5, 22259.0], [42.6, 22259.0], [42.7, 22293.0], [42.8, 22293.0], [42.9, 22293.0], [43.0, 22293.0], [43.1, 22293.0], [43.2, 22304.0], [43.3, 22304.0], [43.4, 22304.0], [43.5, 22304.0], [43.6, 22304.0], [43.7, 22304.0], [43.8, 22657.0], [43.9, 22657.0], [44.0, 22657.0], [44.1, 22657.0], [44.2, 22657.0], [44.3, 22845.0], [44.4, 22845.0], [44.5, 22845.0], [44.6, 22845.0], [44.7, 22845.0], [44.8, 22845.0], [44.9, 22864.0], [45.0, 22864.0], [45.1, 22864.0], [45.2, 22864.0], [45.3, 22864.0], [45.4, 22992.0], [45.5, 22992.0], [45.6, 22992.0], [45.7, 22992.0], [45.8, 22992.0], [45.9, 22992.0], [46.0, 23049.0], [46.1, 23049.0], [46.2, 23049.0], [46.3, 23049.0], [46.4, 23049.0], [46.5, 23060.0], [46.6, 23060.0], [46.7, 23060.0], [46.8, 23060.0], [46.9, 23060.0], [47.0, 23070.0], [47.1, 23070.0], [47.2, 23070.0], [47.3, 23070.0], [47.4, 23070.0], [47.5, 23070.0], [47.6, 23093.0], [47.7, 23093.0], [47.8, 23093.0], [47.9, 23093.0], [48.0, 23093.0], [48.1, 23129.0], [48.2, 23129.0], [48.3, 23129.0], [48.4, 23129.0], [48.5, 23129.0], [48.6, 23129.0], [48.7, 23217.0], [48.8, 23217.0], [48.9, 23217.0], [49.0, 23217.0], [49.1, 23217.0], [49.2, 23241.0], [49.3, 23241.0], [49.4, 23241.0], [49.5, 23241.0], [49.6, 23241.0], [49.7, 23241.0], [49.8, 23296.0], [49.9, 23296.0], [50.0, 23296.0], [50.1, 23296.0], [50.2, 23296.0], [50.3, 23305.0], [50.4, 23305.0], [50.5, 23305.0], [50.6, 23305.0], [50.7, 23305.0], [50.8, 23305.0], [50.9, 23328.0], [51.0, 23328.0], [51.1, 23328.0], [51.2, 23328.0], [51.3, 23328.0], [51.4, 23397.0], [51.5, 23397.0], [51.6, 23397.0], [51.7, 23397.0], [51.8, 23397.0], [51.9, 23397.0], [52.0, 23547.0], [52.1, 23547.0], [52.2, 23547.0], [52.3, 23547.0], [52.4, 23547.0], [52.5, 23554.0], [52.6, 23554.0], [52.7, 23554.0], [52.8, 23554.0], [52.9, 23554.0], [53.0, 23554.0], [53.1, 23610.0], [53.2, 23610.0], [53.3, 23610.0], [53.4, 23610.0], [53.5, 23610.0], [53.6, 23625.0], [53.7, 23625.0], [53.8, 23625.0], [53.9, 23625.0], [54.0, 23625.0], [54.1, 23691.0], [54.2, 23691.0], [54.3, 23691.0], [54.4, 23691.0], [54.5, 23691.0], [54.6, 23691.0], [54.7, 23701.0], [54.8, 23701.0], [54.9, 23701.0], [55.0, 23701.0], [55.1, 23701.0], [55.2, 23788.0], [55.3, 23788.0], [55.4, 23788.0], [55.5, 23788.0], [55.6, 23788.0], [55.7, 23788.0], [55.8, 23826.0], [55.9, 23826.0], [56.0, 23826.0], [56.1, 23826.0], [56.2, 23826.0], [56.3, 23897.0], [56.4, 23897.0], [56.5, 23897.0], [56.6, 23897.0], [56.7, 23897.0], [56.8, 23897.0], [56.9, 23956.0], [57.0, 23956.0], [57.1, 23956.0], [57.2, 23956.0], [57.3, 23956.0], [57.4, 24079.0], [57.5, 24079.0], [57.6, 24079.0], [57.7, 24079.0], [57.8, 24079.0], [57.9, 24079.0], [58.0, 24153.0], [58.1, 24153.0], [58.2, 24153.0], [58.3, 24153.0], [58.4, 24153.0], [58.5, 24183.0], [58.6, 24183.0], [58.7, 24183.0], [58.8, 24183.0], [58.9, 24183.0], [59.0, 24183.0], [59.1, 24293.0], [59.2, 24293.0], [59.3, 24293.0], [59.4, 24293.0], [59.5, 24293.0], [59.6, 24305.0], [59.7, 24305.0], [59.8, 24305.0], [59.9, 24305.0], [60.0, 24305.0], [60.1, 24305.0], [60.2, 24428.0], [60.3, 24428.0], [60.4, 24428.0], [60.5, 24428.0], [60.6, 24428.0], [60.7, 24440.0], [60.8, 24440.0], [60.9, 24440.0], [61.0, 24440.0], [61.1, 24440.0], [61.2, 24440.0], [61.3, 24440.0], [61.4, 24440.0], [61.5, 24440.0], [61.6, 24440.0], [61.7, 24440.0], [61.8, 24485.0], [61.9, 24485.0], [62.0, 24485.0], [62.1, 24485.0], [62.2, 24485.0], [62.3, 24492.0], [62.4, 24492.0], [62.5, 24492.0], [62.6, 24492.0], [62.7, 24492.0], [62.8, 24492.0], [62.9, 24629.0], [63.0, 24629.0], [63.1, 24629.0], [63.2, 24629.0], [63.3, 24629.0], [63.4, 24711.0], [63.5, 24711.0], [63.6, 24711.0], [63.7, 24711.0], [63.8, 24711.0], [63.9, 24711.0], [64.0, 24718.0], [64.1, 24718.0], [64.2, 24718.0], [64.3, 24718.0], [64.4, 24718.0], [64.5, 24750.0], [64.6, 24750.0], [64.7, 24750.0], [64.8, 24750.0], [64.9, 24750.0], [65.0, 24750.0], [65.1, 24801.0], [65.2, 24801.0], [65.3, 24801.0], [65.4, 24801.0], [65.5, 24801.0], [65.6, 24817.0], [65.7, 24817.0], [65.8, 24817.0], [65.9, 24817.0], [66.0, 24817.0], [66.1, 24817.0], [66.2, 24855.0], [66.3, 24855.0], [66.4, 24855.0], [66.5, 24855.0], [66.6, 24855.0], [66.7, 24860.0], [66.8, 24860.0], [66.9, 24860.0], [67.0, 24860.0], [67.1, 24860.0], [67.2, 24860.0], [67.3, 24933.0], [67.4, 24933.0], [67.5, 24933.0], [67.6, 24933.0], [67.7, 24933.0], [67.8, 25044.0], [67.9, 25044.0], [68.0, 25044.0], [68.1, 25044.0], [68.2, 25044.0], [68.3, 25044.0], [68.4, 25060.0], [68.5, 25060.0], [68.6, 25060.0], [68.7, 25060.0], [68.8, 25060.0], [68.9, 25062.0], [69.0, 25062.0], [69.1, 25062.0], [69.2, 25062.0], [69.3, 25062.0], [69.4, 25202.0], [69.5, 25202.0], [69.6, 25202.0], [69.7, 25202.0], [69.8, 25202.0], [69.9, 25202.0], [70.0, 25230.0], [70.1, 25230.0], [70.2, 25230.0], [70.3, 25230.0], [70.4, 25230.0], [70.5, 25295.0], [70.6, 25295.0], [70.7, 25295.0], [70.8, 25295.0], [70.9, 25295.0], [71.0, 25295.0], [71.1, 25296.0], [71.2, 25296.0], [71.3, 25296.0], [71.4, 25296.0], [71.5, 25296.0], [71.6, 25603.0], [71.7, 25603.0], [71.8, 25603.0], [71.9, 25603.0], [72.0, 25603.0], [72.1, 25603.0], [72.2, 25787.0], [72.3, 25787.0], [72.4, 25787.0], [72.5, 25787.0], [72.6, 25787.0], [72.7, 25839.0], [72.8, 25839.0], [72.9, 25839.0], [73.0, 25839.0], [73.1, 25839.0], [73.2, 25839.0], [73.3, 25924.0], [73.4, 25924.0], [73.5, 25924.0], [73.6, 25924.0], [73.7, 25924.0], [73.8, 26133.0], [73.9, 26133.0], [74.0, 26133.0], [74.1, 26133.0], [74.2, 26133.0], [74.3, 26133.0], [74.4, 26204.0], [74.5, 26204.0], [74.6, 26204.0], [74.7, 26204.0], [74.8, 26204.0], [74.9, 26278.0], [75.0, 26278.0], [75.1, 26278.0], [75.2, 26278.0], [75.3, 26278.0], [75.4, 26278.0], [75.5, 26297.0], [75.6, 26297.0], [75.7, 26297.0], [75.8, 26297.0], [75.9, 26297.0], [76.0, 26304.0], [76.1, 26304.0], [76.2, 26304.0], [76.3, 26304.0], [76.4, 26304.0], [76.5, 26304.0], [76.6, 26502.0], [76.7, 26502.0], [76.8, 26502.0], [76.9, 26502.0], [77.0, 26502.0], [77.1, 26583.0], [77.2, 26583.0], [77.3, 26583.0], [77.4, 26583.0], [77.5, 26583.0], [77.6, 26642.0], [77.7, 26642.0], [77.8, 26642.0], [77.9, 26642.0], [78.0, 26642.0], [78.1, 26642.0], [78.2, 26767.0], [78.3, 26767.0], [78.4, 26767.0], [78.5, 26767.0], [78.6, 26767.0], [78.7, 26893.0], [78.8, 26893.0], [78.9, 26893.0], [79.0, 26893.0], [79.1, 26893.0], [79.2, 26893.0], [79.3, 26923.0], [79.4, 26923.0], [79.5, 26923.0], [79.6, 26923.0], [79.7, 26923.0], [79.8, 27171.0], [79.9, 27171.0], [80.0, 27171.0], [80.1, 27171.0], [80.2, 27171.0], [80.3, 27171.0], [80.4, 27240.0], [80.5, 27240.0], [80.6, 27240.0], [80.7, 27240.0], [80.8, 27240.0], [80.9, 27570.0], [81.0, 27570.0], [81.1, 27570.0], [81.2, 27570.0], [81.3, 27570.0], [81.4, 27570.0], [81.5, 27604.0], [81.6, 27604.0], [81.7, 27604.0], [81.8, 27604.0], [81.9, 27604.0], [82.0, 27712.0], [82.1, 27712.0], [82.2, 27712.0], [82.3, 27712.0], [82.4, 27712.0], [82.5, 27712.0], [82.6, 27891.0], [82.7, 27891.0], [82.8, 27891.0], [82.9, 27891.0], [83.0, 27891.0], [83.1, 28133.0], [83.2, 28133.0], [83.3, 28133.0], [83.4, 28133.0], [83.5, 28133.0], [83.6, 28133.0], [83.7, 28191.0], [83.8, 28191.0], [83.9, 28191.0], [84.0, 28191.0], [84.1, 28191.0], [84.2, 28361.0], [84.3, 28361.0], [84.4, 28361.0], [84.5, 28361.0], [84.6, 28361.0], [84.7, 28946.0], [84.8, 28946.0], [84.9, 28946.0], [85.0, 28946.0], [85.1, 28946.0], [85.2, 28946.0], [85.3, 29092.0], [85.4, 29092.0], [85.5, 29092.0], [85.6, 29092.0], [85.7, 29092.0], [85.8, 29194.0], [85.9, 29194.0], [86.0, 29194.0], [86.1, 29194.0], [86.2, 29194.0], [86.3, 29194.0], [86.4, 29285.0], [86.5, 29285.0], [86.6, 29285.0], [86.7, 29285.0], [86.8, 29285.0], [86.9, 29294.0], [87.0, 29294.0], [87.1, 29294.0], [87.2, 29294.0], [87.3, 29294.0], [87.4, 29294.0], [87.5, 29299.0], [87.6, 29299.0], [87.7, 29299.0], [87.8, 29299.0], [87.9, 29299.0], [88.0, 29415.0], [88.1, 29415.0], [88.2, 29415.0], [88.3, 29415.0], [88.4, 29415.0], [88.5, 29415.0], [88.6, 29425.0], [88.7, 29425.0], [88.8, 29425.0], [88.9, 29425.0], [89.0, 29425.0], [89.1, 29445.0], [89.2, 29445.0], [89.3, 29445.0], [89.4, 29445.0], [89.5, 29445.0], [89.6, 29445.0], [89.7, 29500.0], [89.8, 29500.0], [89.9, 29500.0], [90.0, 29500.0], [90.1, 29500.0], [90.2, 30229.0], [90.3, 30229.0], [90.4, 30229.0], [90.5, 30229.0], [90.6, 30229.0], [90.7, 30229.0], [90.8, 30883.0], [90.9, 30883.0], [91.0, 30883.0], [91.1, 30883.0], [91.2, 30883.0], [91.3, 30887.0], [91.4, 30887.0], [91.5, 30887.0], [91.6, 30887.0], [91.7, 30887.0], [91.8, 30887.0], [91.9, 31815.0], [92.0, 31815.0], [92.1, 31815.0], [92.2, 31815.0], [92.3, 31815.0], [92.4, 32043.0], [92.5, 32043.0], [92.6, 32043.0], [92.7, 32043.0], [92.8, 32043.0], [92.9, 32085.0], [93.0, 32085.0], [93.1, 32085.0], [93.2, 32085.0], [93.3, 32085.0], [93.4, 32085.0], [93.5, 32749.0], [93.6, 32749.0], [93.7, 32749.0], [93.8, 32749.0], [93.9, 32749.0], [94.0, 33605.0], [94.1, 33605.0], [94.2, 33605.0], [94.3, 33605.0], [94.4, 33605.0], [94.5, 33605.0], [94.6, 34254.0], [94.7, 34254.0], [94.8, 34254.0], [94.9, 34254.0], [95.0, 34254.0], [95.1, 34465.0], [95.2, 34465.0], [95.3, 34465.0], [95.4, 34465.0], [95.5, 34465.0], [95.6, 34465.0], [95.7, 34637.0], [95.8, 34637.0], [95.9, 34637.0], [96.0, 34637.0], [96.1, 34637.0], [96.2, 34672.0], [96.3, 34672.0], [96.4, 34672.0], [96.5, 34672.0], [96.6, 34672.0], [96.7, 34672.0], [96.8, 35809.0], [96.9, 35809.0], [97.0, 35809.0], [97.1, 35809.0], [97.2, 35809.0], [97.3, 36591.0], [97.4, 36591.0], [97.5, 36591.0], [97.6, 36591.0], [97.7, 36591.0], [97.8, 36591.0], [97.9, 37004.0], [98.0, 37004.0], [98.1, 37004.0], [98.2, 37004.0], [98.3, 37004.0], [98.4, 37044.0], [98.5, 37044.0], [98.6, 37044.0], [98.7, 37044.0], [98.8, 37044.0], [98.9, 37044.0], [99.0, 39459.0], [99.1, 39459.0], [99.2, 39459.0], [99.3, 39459.0], [99.4, 39459.0], [99.5, 40525.0], [99.6, 40525.0], [99.7, 40525.0], [99.8, 40525.0], [99.9, 40525.0], [100.0, 40525.0]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 3300.0, "maxY": 5.0, "series": [{"data": [[36500.0, 1.0], [40500.0, 1.0], [3300.0, 1.0], [6300.0, 1.0], [8700.0, 1.0], [10700.0, 1.0], [12100.0, 1.0], [13600.0, 2.0], [15800.0, 1.0], [16400.0, 1.0], [17400.0, 1.0], [17200.0, 1.0], [18200.0, 1.0], [17800.0, 1.0], [18000.0, 1.0], [17700.0, 1.0], [17600.0, 3.0], [17900.0, 1.0], [17500.0, 1.0], [18900.0, 1.0], [18700.0, 4.0], [19000.0, 1.0], [18800.0, 1.0], [18600.0, 3.0], [19100.0, 1.0], [20300.0, 2.0], [20200.0, 3.0], [20000.0, 2.0], [19900.0, 1.0], [19800.0, 1.0], [19600.0, 1.0], [20400.0, 1.0], [20100.0, 2.0], [19500.0, 1.0], [21300.0, 1.0], [20500.0, 3.0], [21200.0, 2.0], [21100.0, 1.0], [20600.0, 2.0], [21000.0, 2.0], [20900.0, 2.0], [21500.0, 1.0], [20800.0, 2.0], [20700.0, 3.0], [22000.0, 2.0], [21700.0, 3.0], [22200.0, 4.0], [21600.0, 2.0], [21800.0, 2.0], [21900.0, 2.0], [22300.0, 1.0], [23100.0, 1.0], [23200.0, 3.0], [23500.0, 2.0], [22800.0, 2.0], [22900.0, 1.0], [23000.0, 4.0], [23300.0, 3.0], [22600.0, 1.0], [24400.0, 5.0], [23600.0, 3.0], [24100.0, 2.0], [23800.0, 2.0], [24200.0, 1.0], [23900.0, 1.0], [24000.0, 1.0], [23700.0, 2.0], [24300.0, 1.0], [24800.0, 4.0], [25200.0, 4.0], [24700.0, 3.0], [25000.0, 3.0], [24600.0, 1.0], [24900.0, 1.0], [25800.0, 1.0], [26200.0, 3.0], [26600.0, 1.0], [26100.0, 1.0], [26500.0, 2.0], [26300.0, 1.0], [25900.0, 1.0], [25700.0, 1.0], [25600.0, 1.0], [26900.0, 1.0], [26700.0, 1.0], [27100.0, 1.0], [27500.0, 1.0], [27200.0, 1.0], [27600.0, 1.0], [26800.0, 1.0], [27800.0, 1.0], [28300.0, 1.0], [28100.0, 2.0], [27700.0, 1.0], [29200.0, 3.0], [29400.0, 3.0], [29000.0, 1.0], [29500.0, 1.0], [28900.0, 1.0], [29100.0, 1.0], [30200.0, 1.0], [30800.0, 2.0], [32000.0, 2.0], [32700.0, 1.0], [31800.0, 1.0], [34600.0, 2.0], [34200.0, 1.0], [34400.0, 1.0], [33600.0, 1.0], [35800.0, 1.0], [37000.0, 2.0], [39400.0, 1.0]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 40500.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 183.0, "minX": 2.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 183.0, "series": [{"data": [], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 183.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 10.5, "minX": 1.7978799E12, "maxY": 20.0, "series": [{"data": [[1.79788008E12, 20.0], [1.7978799E12, 18.941176470588236], [1.79788014E12, 10.5], [1.79788002E12, 20.0], [1.79787996E12, 20.0]], "isOverall": false, "label": "Stable Traffic Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79788014E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 12223.0, "minX": 1.0, "maxY": 40525.0, "series": [{"data": [[8.0, 12223.0], [2.0, 17624.0], [9.0, 23093.0], [10.0, 30887.0], [11.0, 26893.0], [12.0, 29425.0], [3.0, 24440.0], [13.0, 40525.0], [14.0, 17903.5], [15.0, 39459.0], [16.0, 33605.0], [4.0, 22293.0], [1.0, 17201.0], [17.0, 37004.0], [18.0, 35809.0], [19.0, 37044.0], [20.0, 23269.28395061728], [5.0, 24485.0], [6.0, 18600.0], [7.0, 27712.0]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}, {"data": [[18.863387978142068, 23584.56830601093]], "isOverall": false, "label": "Send Request to Flask App-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 20.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 34.56666666666667, "minX": 1.7978799E12, "maxY": 194.13333333333333, "series": [{"data": [[1.79788008E12, 168.0], [1.7978799E12, 63.46666666666667], [1.79788014E12, 74.66666666666667], [1.79788002E12, 194.13333333333333], [1.79787996E12, 182.93333333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79788008E12, 91.5], [1.7978799E12, 34.56666666666667], [1.79788014E12, 40.666666666666664], [1.79788002E12, 105.73333333333333], [1.79787996E12, 99.63333333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79788014E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 15587.647058823533, "minX": 1.7978799E12, "maxY": 28344.049999999996, "series": [{"data": [[1.79788008E12, 24524.533333333333], [1.7978799E12, 15587.647058823533], [1.79788014E12, 28344.049999999996], [1.79788002E12, 22836.67307692308], [1.79787996E12, 24346.81632653061]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79788014E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 15586.764705882353, "minX": 1.7978799E12, "maxY": 28343.7, "series": [{"data": [[1.79788008E12, 24524.377777777776], [1.7978799E12, 15586.764705882353], [1.79788014E12, 28343.7], [1.79788002E12, 22836.461538461535], [1.79787996E12, 24346.448979591834]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79788014E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.933333333333333, "minX": 1.7978799E12, "maxY": 3.352941176470588, "series": [{"data": [[1.79788008E12, 0.933333333333333], [1.7978799E12, 3.352941176470588], [1.79788014E12, 1.5500000000000003], [1.79788002E12, 1.019230769230769], [1.79787996E12, 1.1020408163265307]], "isOverall": false, "label": "Send Request to Flask App", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79788014E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 3338.0, "minX": 1.7978799E12, "maxY": 40525.0, "series": [{"data": [[1.79788008E12, 36591.0], [1.7978799E12, 23129.0], [1.79788014E12, 40525.0], [1.79788002E12, 28361.0], [1.79787996E12, 34637.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79788008E12, 17446.0], [1.7978799E12, 3338.0], [1.79788014E12, 17201.0], [1.79788002E12, 17733.0], [1.79787996E12, 18700.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79788008E12, 33351.0], [1.7978799E12, 22305.0], [1.79788014E12, 39217.50000000001], [1.79788002E12, 26440.5], [1.79787996E12, 29415.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79788008E12, 36591.0], [1.7978799E12, 23129.0], [1.79788014E12, 40525.0], [1.79788002E12, 28361.0], [1.79787996E12, 34637.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79788008E12, 23788.0], [1.7978799E12, 16466.0], [1.79788014E12, 28568.5], [1.79788002E12, 22772.5], [1.79787996E12, 23554.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79788008E12, 34609.9], [1.7978799E12, 23129.0], [1.79788014E12, 40471.7], [1.79788002E12, 27787.349999999995], [1.79787996E12, 31463.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79788014E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 21769.0, "minX": 1.0, "maxY": 23625.0, "series": [{"data": [[1.0, 23625.0], [2.0, 23316.5], [4.0, 23366.5], [3.0, 21769.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 4.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 21769.0, "minX": 1.0, "maxY": 23625.0, "series": [{"data": [[1.0, 23625.0], [2.0, 23316.5], [4.0, 23366.0], [3.0, 21769.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 4.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.6166666666666667, "minX": 1.7978799E12, "maxY": 0.8666666666666667, "series": [{"data": [[1.79788008E12, 0.75], [1.7978799E12, 0.6166666666666667], [1.79788002E12, 0.8666666666666667], [1.79787996E12, 0.8166666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79788008E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.2833333333333333, "minX": 1.7978799E12, "maxY": 0.8666666666666667, "series": [{"data": [[1.79788008E12, 0.75], [1.7978799E12, 0.2833333333333333], [1.79788014E12, 0.3333333333333333], [1.79788002E12, 0.8666666666666667], [1.79787996E12, 0.8166666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79788014E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.2833333333333333, "minX": 1.7978799E12, "maxY": 0.8666666666666667, "series": [{"data": [[1.79788008E12, 0.75], [1.7978799E12, 0.2833333333333333], [1.79788014E12, 0.3333333333333333], [1.79788002E12, 0.8666666666666667], [1.79787996E12, 0.8166666666666667]], "isOverall": false, "label": "Send Request to Flask App-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79788014E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.2833333333333333, "minX": 1.7978799E12, "maxY": 0.8666666666666667, "series": [{"data": [[1.79788008E12, 0.75], [1.7978799E12, 0.2833333333333333], [1.79788014E12, 0.3333333333333333], [1.79788002E12, 0.8666666666666667], [1.79787996E12, 0.8166666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79788014E12, "title": "Total Transactions Per Second"}},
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

