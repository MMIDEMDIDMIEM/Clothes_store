import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

function TryImage({ userImage, product }) {
  const imageUrl = product?.image?.formats?.medium?.url
    ? `http://localhost:1337${product.image.url}`
    : '/fallback.jpg';

  const svgRef = useRef();
useEffect(() => {
  const svg = d3.select(svgRef.current);
  svg.selectAll('*').remove();

  const g = svg.append('g');

  const imageWidth = 200;
  const imageHeight = 200;

  const xCenter = svgRef.current.clientWidth / 2 - imageWidth / 2;
  const yCenter = svgRef.current.clientHeight / 2 - imageHeight / 2;

  g.append('image')
    .attr('href', imageUrl) // ✅ الأفضل من xlink:href
    .attr('x', xCenter)
    .attr('y', yCenter)
    .attr('width', imageWidth)
    .attr('height', imageHeight)
    .attr('opacity', 0.8);

  const zoom = d3.zoom()
    .scaleExtent([0.5, 3])
    .on('zoom', (event) => {
      g.attr('transform', event.transform);
    });

  svg.call(zoom).call(zoom.transform, d3.zoomIdentity);
}, [imageUrl]);


  return (
    <div className="relative w-full h-[800px] border overflow-hidden rounded-md shadow-md">
      {/* صورة المستخدم في الخلفية */}
      <img
        src={userImage}
        alt="User"
        className="absolute top-0 left-0 w-full h-full object-cover z-10"
      />

      {/* صورة التيشيرت بـ D3 */}
      <svg
        ref={svgRef}
        className="absolute top-0 left-0 w-full h-full z-20"
        width="100%"
        height="100%"
      />
    </div>
  );
}

export default TryImage;
