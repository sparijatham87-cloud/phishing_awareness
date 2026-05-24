/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import * as d3 from 'd3';

export const ThreatMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = 800;
    const height = 400;

    // Clear previous
    svg.selectAll("*").remove();

    // Define points for stylized map (normalized 0-1)
    const continents = [
      { name: 'NA', points: [[0.1, 0.2], [0.3, 0.2], [0.3, 0.5], [0.1, 0.5]] },
      { name: 'SA', points: [[0.25, 0.6], [0.35, 0.6], [0.3, 0.9], [0.2, 0.8]] },
      { name: 'EU', points: [[0.45, 0.15], [0.55, 0.15], [0.55, 0.35], [0.45, 0.35]] },
      { name: 'AF', points: [[0.45, 0.45], [0.6, 0.45], [0.55, 0.8], [0.4, 0.7]] },
      { name: 'AS', points: [[0.6, 0.1], [0.9, 0.2], [0.85, 0.6], [0.65, 0.5]] },
      { name: 'AU', points: [[0.75, 0.7], [0.9, 0.75], [0.85, 0.9], [0.75, 0.85]] }
    ];

    const projection = (p: number[]) => [p[0] * width, p[1] * height];

    // Draw grid
    for (let i = 0; i <= 10; i++) {
      svg.append('line')
        .attr('x1', (i / 10) * width)
        .attr('y1', 0)
        .attr('x2', (i / 10) * width)
        .attr('y2', height)
        .attr('stroke', 'rgba(34, 211, 238, 0.05)')
        .attr('stroke-width', 1);
      
      svg.append('line')
        .attr('x1', 0)
        .attr('y1', (i / 10) * height)
        .attr('x2', width)
        .attr('y2', (i / 10) * height)
        .attr('stroke', 'rgba(34, 211, 238, 0.05)')
        .attr('stroke-width', 1);
    }

    // Draw continents
    continents.forEach(c => {
      const line = d3.line().curve(d3.curveBasisClosed);
      const projectedPoints = c.points.map(p => projection(p)) as [number, number][];
      
      svg.append('path')
        .attr('d', line(projectedPoints))
        .attr('fill', 'rgba(15, 23, 42, 0.8)')
        .attr('stroke', 'rgba(34, 211, 238, 0.2)')
        .attr('stroke-width', 1);
    });

    // Attacks
    const attackSources = [
      [0.2, 0.3], [0.5, 0.2], [0.75, 0.3], [0.5, 0.6], [0.85, 0.8]
    ];
    const target = [0.25, 0.4]; // Centered roughly on US East for 'target'

    attackSources.forEach((source, i) => {
      const s = projection(source);
      const t = projection(target);

      // Pulse at source
      const pulse = svg.append('circle')
        .attr('cx', s[0])
        .attr('cy', s[1])
        .attr('r', 4)
        .attr('fill', 'rgba(239, 68, 68, 0.6)');
      
      (function repeat() {
        pulse.transition()
          .duration(2000)
          .attr('r', 12)
          .style('opacity', 0)
          .on('end', () => {
             pulse.attr('r', 4).style('opacity', 0.6);
             repeat();
          });
      })();

      // Attack line
      const path = svg.append('path')
        .attr('d', `M${s[0]},${s[1]} Q${(s[0]+t[0])/2},${(s[1]+t[1])/2 - 50} ${t[0]},${t[1]}`)
        .attr('fill', 'none')
        .attr('stroke', 'url(#line-gradient)')
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', '1000')
        .attr('stroke-dashoffset', '1000');

      path.transition()
        .delay(i * 1500)
        .duration(3000)
        .attr('stroke-dashoffset', '0')
        .on('end', function repeat() {
          d3.select(this)
            .attr('stroke-dashoffset', '1000')
            .transition()
            .duration(3000)
            .attr('stroke-dashoffset', '0')
            .on('end', repeat);
        });
    });

    // Defs
    const defs = svg.append('defs');
    const gradient = defs.append('linearGradient')
      .attr('id', 'line-gradient')
      .attr('gradientUnits', 'userSpaceOnUse');
    
    gradient.append('stop').attr('offset', '0%').attr('stop-color', 'rgba(239, 68, 68, 0)');
    gradient.append('stop').attr('offset', '100%').attr('stop-color', 'rgba(239, 68, 68, 0.8)');

  }, []);

  return (
    <div className="w-full h-full relative overflow-hidden glass rounded-3xl border-white/5 bg-slate-950/50 flex flex-col p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
           <h3 className="text-white font-display font-black uppercase tracking-widest text-xs">GLOBAL_THREAT_MONITOR</h3>
           <p className="text-[10px] text-slate-500 font-mono mt-1">Real-time simulation of active phishing nodes</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[9px] text-red-500 font-bold uppercase tracking-widest">Active_Origins: 12</span>
           </div>
           <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-widest">Protected_Nodes: 8.2k</span>
           </div>
        </div>
      </div>
      <div className="flex-1 min-h-[300px]">
        <svg 
          ref={svgRef} 
          viewBox="0 0 800 400" 
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        />
      </div>
    </div>
  );
};
