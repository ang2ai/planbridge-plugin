const babel = require('@babel/core');
const plugin = require('../src/index.js');

const input = `
export default function ProductCard({ product }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>{product.price}원</p>
      <button onClick={handleCart}>장바구니 담기</button>
      <a href="/detail">상세보기</a>
    </div>
  );
}
`;

const result = babel.transformSync(input, {
  filename: 'src/components/ProductCard.jsx',
  plugins: [
    plugin,
    '@babel/plugin-transform-react-jsx',
  ],
  presets: [],
});

console.log('=== 변환 결과 ===\n');
console.log(result.code);
console.log('\n=== data-pb-id 확인 ===');
const pbIds = result.code.match(/data-pb-id="[^"]+"/g) || [];
pbIds.forEach(id => console.log(' ✅', id));
