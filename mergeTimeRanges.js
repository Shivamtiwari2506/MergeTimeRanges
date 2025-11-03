const mergeTimeRanges = (ranges, threshold) => {
   if (!Array.isArray(ranges) || ranges.length === 0) return [];
 
   // Sort the array in ascending by start time
   ranges.sort((a, b) => a[0] - b[0]);
 
   const mergedIntervals = [];
   let currentRange = [...ranges[0]];
 
   for (let i = 1; i < ranges.length; i++) {
     const nextRange = ranges[i];
 
     if (nextRange[0] <= currentRange[1] + threshold) {
       currentRange[1] = Math.max(currentRange[1], nextRange[1]);
     } else {
       mergedIntervals.push(currentRange);
       currentRange = [...nextRange];
     }
   }
 
   mergedIntervals.push(currentRange);
 
   return mergedIntervals;
 };
 
 module.exports = { mergeTimeRanges };
 