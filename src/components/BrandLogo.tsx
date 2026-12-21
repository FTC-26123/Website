import logo from "@/assets/beyond-pi-logo.png.asset.json";

const BrandLogo = ({ className = "" }: { className?: string }) => (
  <img
    src={`https://pi26123pi.lovable.app${logo.url}`}
    alt="Beyond Pi logo"
    className={`object-contain ${className}`}
  />
);

export default BrandLogo;