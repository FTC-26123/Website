import logo from "@/assets/beyond-pi-logo.png.asset.json";

const BrandLogo = ({ className = "" }: { className?: string }) => (
  <img
    src={`https://beyond-pi-website.lovable.app${logo.url}`}
    alt="Beyond Pi logo"
    className={`object-contain ${className}`}
  />
);

export default BrandLogo;