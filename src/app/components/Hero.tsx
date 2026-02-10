export default function Hero() {
  return (
    <div
      className="py-20 md:py-32"
      style={{
        backgroundImage:
          "linear-gradient(rgba(240,237,230,0.85), rgba(240,237,230,0.92)), url('https://picsum.photos/seed/stela-hero/1800/1100')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-5xl md:text-6xl lg:text-7xl text-gray-800 mb-8 tracking-tight font-serif">
          Elegância e Sofisticação
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Peças únicas e exclusivas que celebram momentos especiais. 
          Cada joia é cuidadosamente selecionada para transmitir luxo e atemporalidade.
        </p>
      </div>
    </div>
  );
}
