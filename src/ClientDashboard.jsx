import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Smartphone, Laptop, Tablet, Watch, Gamepad2, Monitor, Printer, Camera, HardDrive, ArrowLeft, HelpCircle } from "lucide-react";

// Expanded list of service categories with more models
const serviceCategories = [
  {
    name: 'Mobile Phones',
    icon: Smartphone,
    models: [
      'iPhone 14 Pro', 'Samsung Galaxy S23', 'Google Pixel 7', 'OnePlus 11', 'Xiaomi 13',
      'iPhone 13 Mini', 'Samsung Galaxy Z Fold 4', 'Google Pixel 6a', 'OnePlus 10 Pro', 'Xiaomi 12 Pro',
      'Oppo Find X5 Pro', 'Vivo X80 Pro', 'Realme GT Neo 3', 'Asus ROG Phone 6', 'Sony Xperia 1 IV'
    ]
  },
  {
    name: 'Laptops',
    icon: Laptop,
    models: [
      'MacBook Pro 16"', 'Dell XPS 15', 'HP Spectre x360', 'Lenovo ThinkPad X1', 'Razer Blade 15',
      'MacBook Air M2', 'Dell Inspiron 16', 'HP Envy 13', 'Lenovo Yoga 9i', 'Asus ROG Zephyrus G14',
      'Microsoft Surface Laptop 5', 'Acer Swift 5', 'MSI GE76 Raider', 'Gigabyte Aero 16', 'Huawei MateBook X Pro'
    ]
  },
  {
    name: 'Tablets',
    icon: Tablet,
    models: [
      'iPad Pro 12.9"', 'Samsung Galaxy Tab S8', 'Microsoft Surface Pro 9', 'Lenovo Tab P12 Pro', 'Amazon Fire HD 10',
      'iPad Air 5', 'Samsung Galaxy Tab S7 FE', 'Microsoft Surface Go 3', 'Lenovo Tab M10 Plus', 'Amazon Fire Max 11',
      'Xiaomi Pad 5', 'Huawei MatePad Pro', 'Oppo Pad', 'Realme Pad', 'Google Pixel Tablet'
    ]
  },
  {
    name: 'Smartwatches',
    icon: Watch,
    models: [
      'Apple Watch Ultra', 'Samsung Galaxy Watch 5', 'Garmin Fenix 7', 'Google Pixel Watch', 'Fitbit Sense 2',
      'Apple Watch Series 8', 'Samsung Galaxy Watch 4 Classic', 'Garmin Forerunner 955', 'Huawei Watch GT 3 Pro', 'Amazfit GTR 4',
      'Suunto 9 Peak Pro', 'Polar Grit X Pro', 'Xiaomi Watch S1 Pro', 'OnePlus Watch', 'Mobvoi TicWatch Pro 5'
    ]
  },
  {
    name: 'Game Consoles',
    icon: Gamepad2,
    models: [
      'PlayStation 5', 'Xbox Series X', 'Nintendo Switch', 'Steam Deck', 'Asus ROG Ally',
      'PlayStation 4 Pro', 'Xbox Series S', 'Nintendo Switch OLED', 'Valve Index', 'Meta Quest 2',
      'PlayStation VR2', 'Xbox One X', 'Nintendo Switch Lite', 'Oculus Quest 3', 'Logitech G Cloud'
    ]
  },
  {
    name: 'Desktops',
    icon: Monitor,
    models: [
      'iMac 24"', 'Dell Alienware Aurora', 'HP Omen 45L', 'Lenovo Legion Tower 7i', 'Custom Built PC',
      'Mac Mini M2', 'Dell XPS Desktop', 'HP Pavilion Gaming Desktop', 'Lenovo IdeaCentre Gaming 5', 'Asus ROG Strix GA15',
      'Microsoft Surface Studio 2+', 'Acer Predator Orion 7000', 'MSI Trident AS', 'CyberPowerPC Gamer Xtreme', 'Corsair Vengeance i7400'
    ]
  },
  {
    name: 'Printers',
    icon: Printer,
    models: [
      'HP OfficeJet Pro 9015e', 'Brother MFC-L2750DW', 'Epson EcoTank ET-4850', 'Canon PIXMA TR8620a', 'HP LaserJet Pro M283fdw',
      'Brother HL-L2370DW', 'Epson WorkForce Pro WF-4820', 'Canon imageCLASS MF455dw', 'HP Smart Tank 7602', 'Lexmark B2236dw',
      'Xerox B210', 'Ricoh SP C261SFNw', 'Kyocera ECOSYS P5026cdw', 'Dell C1760nw', 'Samsung Xpress M2020W'
    ]
  },
  {
    name: 'Cameras',
    icon: Camera,
    models: [
      'Sony A7 IV', 'Canon EOS R6 Mark II', 'Nikon Z8', 'Fujifilm X-T5', 'Panasonic Lumix S5 II',
      'Sony A6700', 'Canon EOS R7', 'Nikon Z fc', 'Fujifilm X-H2S', 'Panasonic Lumix GH6',
      'Sony ZV-E10', 'Canon EOS M50 Mark II', 'Nikon Z50', 'Fujifilm X-T30 II', 'Panasonic Lumix G95'
    ]
  },
  {
    name: 'Data Recovery',
    icon: HardDrive,
    models: [
      'Seagate Barracuda HDD', 'WD Blue SSD', 'Samsung 980 Pro NVMe', 'Crucial MX500 SATA SSD', 'SanDisk USB Drive',
      'Seagate IronWolf NAS HDD', 'WD Black SN850X NVMe', 'Samsung 870 EVO SATA SSD', 'Crucial P5 Plus NVMe', 'Kingston DataTraveler Max',
      'Toshiba Canvio Basics HDD', 'ADATA XPG SX8200 Pro NVMe', 'PNY CS900 SATA SSD', 'Lexar JumpDrive S47 USB', 'LaCie Rugged Mini HDD'
    ]
  },
];

export default function ClientDashboard() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Get user from navigation state or provide a fallback
  const user = location.state?.user || { fullName: 'User', email: 'user@example.com' };
  const userInitial = user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U';

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const handleModelClick = (model) => {
    // Navigate to booking screen with the selected model
    navigate("/book", { state: { deviceModel: model, user } });
  };

  const handleBackFromModels = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-peach-50 p-6">
      <header className="relative flex justify-center items-center mb-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-brandOrange-900">CDO REPAIR HUB</h1>
          <p className="text-gray-600">Find reliable tech repair in CDO</p>
        </div>
        <div className="absolute right-0 flex items-center space-x-4">
          <Link to="/contact-about" state={{ user }} className="text-gray-600 hover:text-brandOrange-600 font-medium flex items-center active:scale-95 transition-transform">
            <HelpCircle className="w-5 h-5 mr-1" /> About/Contact
          </Link>
          <Link to="/profile" state={{ user }} className="w-10 h-10 bg-brandOrange-500 rounded-full flex items-center justify-center text-white font-bold active:scale-95 transition-transform">
            {userInitial}
          </Link>
        </div>
      </header>

      <div className="bg-brandOrange-500 rounded-xl p-6 text-white mb-8 shadow-md">
        <h2 className="text-xl font-bold mb-2">Need a fix fast?</h2>
        <Link to="/book" className="inline-block bg-white text-brandOrange-600 px-4 py-2 rounded-md font-semibold mt-2 hover:bg-peach-50 active:scale-95 transition-transform">
          Book a Repair Now
        </Link>
      </div>

      <h3 className="text-lg font-bold text-gray-800 mb-4">Service Categories</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {serviceCategories.map((category) => (
          <div
            key={category.name}
            onClick={() => handleCategoryClick(category)}
            className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center justify-center border border-peach-100 cursor-pointer hover:shadow-md hover:border-brandOrange-500 transition-all"
          >
            <category.icon className="text-brandOrange-500 w-10 h-10 mb-2 stroke-2" />
            <span className="font-medium text-center text-sm">{category.name}</span>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 transition-opacity duration-300">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md transform transition-all duration-300 scale-100">
            <div className="relative flex items-center justify-center mb-4 border-b pb-3">
              <button onClick={handleBackFromModels} className="absolute left-0 text-gray-500 hover:text-brandOrange-600 active:scale-95 transition-transform">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h3 className="text-xl font-bold text-brandOrange-900">
                {selectedCategory.name}
              </h3>
            </div>
            <p className="text-sm text-gray-500 mb-4 text-center">Select a model to book a repair.</p>
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {selectedCategory.models.map((model) => (
                <li
                  key={model}
                  onClick={() => handleModelClick(model)}
                  className="p-3 rounded-md hover:bg-peach-50 cursor-pointer transition-colors font-medium"
                >
                  {model}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

    </div>
  );
}