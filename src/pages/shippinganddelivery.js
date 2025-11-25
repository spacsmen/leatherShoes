import Image from "next/image";

export default function ShippingAndDelivery() {
  return (
    <main className="bg-white min-h-screen font-sans">
      {/* Top Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left Text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            WE DELIVER <br /> YOUR ORDER
          </h1>
          <p className="mt-3 text-lg font-semibold text-blue-600">
            10-20 AUGUST 60% OFF
          </p>

          {/* Icons */}
          <div className="flex gap-6 mt-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 flex items-center justify-center rounded-full">
                🚚
              </div>
              <p className="mt-1 text-sm font-medium">Truck</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 flex items-center justify-center rounded-full">
                🏠
              </div>
              <p className="mt-1 text-sm font-medium">Warehouse</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 flex items-center justify-center rounded-full">
                📦
              </div>
              <p className="mt-1 text-sm font-medium">Sorting</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 flex items-center justify-center rounded-full">
                ✈️
              </div>
              <p className="mt-1 text-sm font-medium">Air Cargo</p>
            </div>
          </div>

          {/* Description */}
          <p className="mt-6 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
            nonummy nibh euismod.
          </p>

          {/* Button */}
          <button className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition">
            Read More
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/del.jpg"
              alt="Delivery Person"
              width={500}
              height={400}
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
