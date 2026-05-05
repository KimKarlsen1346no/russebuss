import img1 from "@assets/slider3_1777991884184.jpg";
import img2 from "@assets/69A4CA09-E3FD-49B0-A50F-031E49D19E49_1_201_a-scaled_1777991884185.jpeg";
import img3 from "@assets/12597054_10207713083721307_550530143_o_1777991884185.jpeg";
import img4 from "@assets/A0AC1027-9745-44BD-A502-DBDC787A99BE-scaled_1777991884186.jpeg";
import img5 from "@assets/6AEAAA16-F53C-4B34-8FE5-FCE28EA09DE3_4_5005_c_1777991884186.jpeg";
import img6 from "@assets/12755405_10207713084081316_1760692508_o_1777991884187.jpeg";
import img7 from "@assets/12765605_10207713084121317_1172979724_o_1777991884187.jpeg";

const images = [
  { src: img1, label: "Lounge" },
  { src: img2, label: "Interiør" },
  { src: img3, label: "Lyd og lys" },
  { src: img4, label: "Russebuss" },
  { src: img5, label: "Dekor" },
  { src: img6, label: "Eventbuss" },
  { src: img7, label: "Interiør premium" },
];

export default function Gallery() {
  return (
    <section id="busser" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16">
          Våre busser
        </h2>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl group break-inside-avoid border border-card-border shadow-lg"
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xl font-bold text-white tracking-wide">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
