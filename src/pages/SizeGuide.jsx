import React from 'react';

const TOPS_SIZES = [
  { size: 'XS', chest: '34-36', length: '26', shoulder: '16.5', sleeve: '24' },
  { size: 'S', chest: '36-38', length: '27', shoulder: '17', sleeve: '24.5' },
  { size: 'M', chest: '38-40', length: '28', shoulder: '18', sleeve: '25' },
  { size: 'L', chest: '40-42', length: '29', shoulder: '19', sleeve: '25.5' },
  { size: 'XL', chest: '42-44', length: '30', shoulder: '20', sleeve: '26' }
];

const BOTTOMS_SIZES = [
  { size: '28', waist: '28-29', inseam: '30', rise: '10', legOpening: '6.5' },
  { size: '30', waist: '30-31', inseam: '32', rise: '10.5', legOpening: '7' },
  { size: '32', waist: '32-33', inseam: '32', rise: '11', legOpening: '7.5' },
  { size: '34', waist: '34-35', inseam: '34', rise: '11.5', legOpening: '8' }
];

export default function SizeGuide() {
  return (
    <div className="py-16 px-6 max-w-5xl mx-auto min-h-[80vh] text-left">
      
      {/* Title */}
      <h2 className="font-display text-4xl md:text-5xl font-black uppercase text-theme-text text-center mb-16 tracking-wide">
        SIZE GUIDE
      </h2>

      {/* Tops and Outerwear Section */}
      <div className="mb-16">
        <h3 className="font-display font-extrabold text-sm tracking-widest text-theme-text uppercase mb-6 border-b border-theme-border pb-2">
          TOPS & OUTERWEAR (INCHES)
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-theme-border text-theme-muted uppercase tracking-wider font-bold">
                <th className="py-3 px-4 w-24">Size</th>
                <th className="py-3 px-4">Chest</th>
                <th className="py-3 px-4">Length</th>
                <th className="py-3 px-4">Shoulder</th>
                <th className="py-3 px-4">Sleeve</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-theme-border text-theme-text font-light">
              {TOPS_SIZES.map((row) => (
                <tr key={row.size} className="hover:bg-theme-card/30 transition-colors">
                  <td className="py-4 px-4 font-bold">{row.size}</td>
                  <td className="py-4 px-4">{row.chest}</td>
                  <td className="py-4 px-4">{row.length}</td>
                  <td className="py-4 px-4">{row.shoulder}</td>
                  <td className="py-4 px-4">{row.sleeve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottoms Section */}
      <div>
        <h3 className="font-display font-extrabold text-sm tracking-widest text-theme-text uppercase mb-6 border-b border-theme-border pb-2">
          BOTTOMS (INCHES)
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-theme-border text-theme-muted uppercase tracking-wider font-bold">
                <th className="py-3 px-4 w-24">Size</th>
                <th className="py-3 px-4">Waist</th>
                <th className="py-3 px-4">Inseam</th>
                <th className="py-3 px-4">Rise</th>
                <th className="py-3 px-4">Leg Opening</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-theme-border text-theme-text font-light">
              {BOTTOMS_SIZES.map((row) => (
                <tr key={row.size} className="hover:bg-theme-card/30 transition-colors">
                  <td className="py-4 px-4 font-bold">{row.size}</td>
                  <td className="py-4 px-4">{row.waist}</td>
                  <td className="py-4 px-4">{row.inseam}</td>
                  <td className="py-4 px-4">{row.rise}</td>
                  <td className="py-4 px-4">{row.legOpening}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
