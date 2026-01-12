import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Building2, Target, Award, ChevronRight, Instagram } from 'lucide-react';

export default function CompanyProfile() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const services = [
    {
      title: "Geoteknik",
      items: [
        "Penyelidikan Lapangan:",
        "• Boring/Coring: N-SPT",
        "• Sondir/Dutch Cone Penetration Test (DCPT)",
        "• Dinamic Cone Penetrometer (DCP)",
        "• Hand Auger (Bor Tangan)",
        "• Test Pit (Galian Uji)",
        "• Survei dan Pemetaan Geoteknik"
      ]
    },
    {
      title: "Analisis dan Konsultasi",
      items: [
        "• Analisis Kestabilan Lereng",
        "• Analisis Perkuatan Tanah",
        "• Analisis Daya Dukung Tanah"
      ]
    },
    {
      title: "Uji Laboratorium",
      items: [
        "• Uji Laboratorium Tanah",
        "• Uji Laboratorium Batuan"
      ]
    },
    {
      title: "Geolistrik",
      items: [
        "• Penyelidikan Air Tanah",
        "• Analisis & Mitigasi Longsoran",
        "• Survei Mineral & Bahan Galian",
        "• Interpretasi Struktur Geologi",
        "• Limbah Industri"
      ]
    },
    {
      title: "Survei dan Topografi",
      items: [
        "• Pemetaan (GNSS Geodetik)",
        "• Analisis GIS",
        "• UAV/Drone/Foto Udara",
        "• Topografi"
      ]
    },
    {
      title: "Geologi",
      items: [
        "• Mapping Geologi",
        "• Analisis Struktur",
        "• Explorasi Bahan Galian",
        "• Mitigasi Kebencanaan"
      ]
    },
    {
      title: "Arsitektural",
      items: [
        "• Perencanaan konstruksi bangunan (Arsitektur, Struktur, MEP)",
        "Produk perencanaan termasuk:",
        "- DED",
        "- Rendering Animasi",
        "- 3D Modeling (CAD, SKP, BIM)",
        "• Perencanaan Desain Interior"
      ]
    }
  ];

  const projects = [
    {
      title: "Geoteknik",
      location: "Manatuto, Baucau & Viqueque",
      description: "Analisis CPT di Manatuto, Baucau & Viqueque. Waktu Proyek selama 2 minggu dimulai dari tanggal 22 Januari sampai berakhir di tanggal 4 Februari 2025."
    },
    {
      title: "Geolistrik - Electrical Resistivity Tomography",
      location: "Takari & Oefoe, Rote",
      description: "Geolistrik di Takari, Kabupaten Kupang dan di Oefoe, Rote Barat, Kabupaten Rote Ndao dengan waktu proyek selama 3 minggu dimulai dari tanggal 24 Maret sampai berakhir di tanggal 9 April 2025."
    }
  ];

  const whyChooseUs = [
    {
      title: "Ringkasan",
      text: "AGP sendiri sangat menjunjung tinggi nilai dan norma juga prosedur (SOP) yang berkaitan dengan perusahaan, karyawan, pekerjaan, dan lainnya"
    },
    {
      title: "Tim",
      text: "Tim dengan Personil yang memiliki kemampuan spesifik sesuai dengan pekerjaan penyelidikan dan investigasi dilapangan, dan berpengalaman di bidang ilmu dan pekerjaan yang sama."
    },
    {
      title: "Peralatan dan Pemprosesan Data",
      text: "Peralatan dan mesin serta memproses data yang mumpuni sehingga bisa memaksimalkan pekerjaan agar dapat diperoleh data dan informasi lapangan yang benar dan tepat sesuai jenis pekerjaan yang dilakukan."
    },
    {
      title: "Hasil",
      text: "Laporan akhir berupa informasi akurat dari hasil uji lapangan, pemodelan dan justifikasi teknis. Perhitungan detail sesuai pedoman SNI, dan terakhir dapat memberikan rekomendasi terhadap suatu penyelidikan atau investigasi yang dilakukan."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="text-2xl font-bold">
                <span className="text-gray-600">A</span>
                <span className="text-yellow-500">G</span>
                <span className="text-gray-600">P</span>
              </div>
              <span className="text-sm text-gray-600">CV. AGAPE GEOCORE PARAMARTA</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-yellow-500 transition">Home</a>
              <a href="#about" className="text-gray-700 hover:text-yellow-500 transition">Tentang</a>
              <a href="#services" className="text-gray-700 hover:text-yellow-500 transition">Layanan</a>
              <a href="#projects" className="text-gray-700 hover:text-yellow-500 transition">Proyek</a>
              <a href="#contact" className="text-gray-700 hover:text-yellow-500 transition">Kontak</a>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:bg-yellow-50 rounded">Home</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:bg-yellow-50 rounded">Tentang</a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:bg-yellow-50 rounded">Layanan</a>
              <a href="#projects" className="block px-3 py-2 text-gray-700 hover:bg-yellow-50 rounded">Proyek</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:bg-yellow-50 rounded">Kontak</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-4">
                <span className="text-gray-700">COMPANY</span><br/>
                <span className="text-gray-600">PROFILE</span>
              </h1>
              <p className="text-sm text-gray-500 mb-4">ENGINEERING & SCIENCE</p>
              <div className="bg-yellow-500 text-white text-6xl font-bold px-8 py-6 inline-block mb-6">
                2025
              </div>
              <p className="text-xl text-gray-600 italic mb-4">FROM EAST TO THE BIGGEST</p>
              <p className="text-sm text-gray-500">agapegeocoreparamarta@gmail.com</p>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-yellow-100 to-yellow-50 flex items-center justify-center">
                  <Building2 className="w-32 h-32 text-yellow-500 opacity-50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-yellow-500 text-white p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6">Tentang kami ...</h2>
              <div className="space-y-4 text-sm leading-relaxed">
                <p>
                  CV. Agape Geocore Paramarta (AGP) adalah Perusahaan yang berdiri sejak tahun 2024, berkomitmen untuk memberikan solusi terbaik dalam mengumpulkan & menginterpretasikan data Geoteknik, survei geologi permukaan maupun bawah permukaan.
                </p>
                <p>
                  Bersama juga berperan untuk pekerjaan arsitektural dan desain interior.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-700 mb-6">Selamat Datang di Perusahaan Kami</h2>
              <p className="text-gray-600 leading-relaxed">
                Sebagai bagian pendukung suatu proyek pembangunan yang berkelanjutan serta upaya penelitian, investigasi, dan asesmen akan setiap potensi bahaya geologi demi terwujudnya ketahanan akan suatu produk proyek konstruksi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-700 mb-12">Visi dan Misi Kami</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">Visi</h3>
              <p className="text-gray-600 leading-relaxed">
                Mengoptimalkan sumber daya alam (SDA) dan meningkatkan kualitas dan nilai sumber daya manusia (SDM) untuk memberikan kontribusi terbaik bagi pemegang saham, pemangku kepentingan, daerah, bangsa, dan negara, dalam upaya mewujudkan keadilan sosial bagi seluruh rakyat Indonesia.
              </p>
            </div>

            <div className="bg-yellow-500 text-white p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Misi</h3>
              <p className="leading-relaxed">
                Memberdayakan sumber daya manusia setempat melalui pengembangan kapasitas dan peningkatan kapabilitas pegawai sebagai upaya pengembangan sumber daya manusia yang memberikan manfaat bagi daerah, bangsa, dan negara.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-700 mb-4">Produk dan Layanan Kami</h2>
          <p className="text-gray-600 mb-12">Layanan yang ditawarkan meliputi:</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <ChevronRight className="text-yellow-500 mr-2" />
                  {service.title}
                </h3>
                <ul className="text-gray-600 text-sm space-y-1">
                  {service.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialization */}
      <section className="py-16 bg-yellow-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8">Pekerjaan Spesialisasi Kami</h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-sm leading-relaxed">
            <div>
              <p className="mb-4">
                Bergerak di bidang penyelidikan dan investigasi geologi dan geoteknik. Termasuk didalamnya adalah Sondir (Cone Penetration Test), Geolistrik (Resistivity), dan Pemboran (Coring & SPT).
              </p>
              <p className="mb-4">
                Penyelidikan/investigasi sondir dilakukan untuk mengetahui daya dukung tanah dan mengidentifikasi stratifikasi lapisan tanah tanpa mengambil sampel tanah. Timur Laser Project merupakan salah satu project pertama CV Agape untuk kegiatan Sondir CPT untuk rencana berdirinya di Daerah Manatuto.
              </p>
            </div>
            <div>
              <p className="mb-4">
                Penyelidikan/investigasi geolistrik dilakukan untuk mengidentifikasi kondisi bawah permukaan berdasarkan sifat resistivitas kelistrikan.
              </p>
              <p>
                Penyelidikan/investigasi dengan pemboran (Coring & SPT) dilakukan untuk mengambil sampel tanah atau Batuan dari bawah permukaan untuk analisis laboratorium dan menentukan parameter teknis tanah. Seperti kepadatan, kekuatan geser, dan konsistensi.
              </p>
              <p className="mt-4">
                Bersama juga berperan untuk kegiatan Arsitektural yakin perencanaan dengan produk akhir berupa Detail Engineering Design (DED) dan Desain Interior.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm text-yellow-600 font-semibold mb-2">AGP FROM EAST FOR THE BIGGEST</p>
            <h2 className="text-4xl font-bold text-gray-700">Kenapa Memilih Perusahaan Kami?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {whyChooseUs.map((item, index) => (
              <div key={index} className={`p-6 rounded-lg ${index % 2 === 0 ? 'bg-gray-50' : 'bg-yellow-50'}`}>
                <h3 className="text-xl font-bold text-yellow-600 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-700 mb-12">Proyek AGP</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-yellow-500 text-white p-6 rounded-lg">
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-sm mb-4">{project.description}</p>
                <div className="aspect-video bg-white/20 rounded-lg flex items-center justify-center">
                  <Target className="w-16 h-16 text-white/50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-700 mb-4">Hubungi Kami untuk Informasi lebih</h2>
          
          <div className="mb-8">
            <div className="flex items-start space-x-3 text-gray-600">
              <MapPin className="text-red-500 mt-1 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold">Kantor Pusat:</p>
                <p>Perumahan Nusa Persada Naioni, Jalan Sikib,</p>
                <p>Desa/Kelurahan Naioni, Kec. Alak, Kota Kupang,</p>
                <p>Provinsi Nusa Tenggara Timur, Kode Pos:85239</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-500 text-white p-8 rounded-lg">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">082247886342</p>
                    <p className="text-sm">085256538232</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="w-6 h-6" />
                  <p className="font-semibold">agapegeocoreparamarta@gmail.com</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-6 h-6 text-green-300" />
                  <p className="font-semibold">082247886342</p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Instagram className="w-6 h-6 text-pink-300" />
                  <p className="font-semibold">agp_engineering</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-16 bg-gradient-to-r from-gray-100 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-700 mb-4">Bergabunglah Bersama Kami</h2>
          <div className="flex items-center justify-center space-x-2 text-gray-400 text-2xl">
            <span>•</span>
            <span>•</span>
            <span>•</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="italic text-gray-400">Tidak ada yang lainnya lagi.</p>
          <p className="mt-4">&copy; 2025 CV. Agape Geocore Paramarta. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}