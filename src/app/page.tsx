export default function Home() {
  return (
    <div className="space-y-6 text-center">
      <h1 className="text-2xl font-extrabold">Welcome to Home Page
        "Welcome to MyWebsite – Your Digital Partner"
      </h1>
      <div className="grid grid-col md:grid-cols-3 gap-6 mt-50">
        <img src="/pic.jpg" alt="Home 2" className="w-64 rounded-full shadowx1" />

        <h2 className="text-2xl font-bold">online business 
           Welcome to Home Page
          "We create modern,
          fast and responsive 
            websites to grow 
          your business online."
        </h2>
        <img src="/ui.jpg" alt="Home 2" className="w-64 rounded-full shadow1g" />
      </div>
    </div>
  );
}