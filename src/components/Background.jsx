
const Background = () => {
  return (
    <section className="absolute inset-0 bg-black/40">
      <div className="relative h-screen overflow-y-hidden">
        {/*video */}
        <div className="absolute inset-0 -z-10">
          <video
            className="w-full h-full object-cover"
            src="/public/assets/cube.mp4" 
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
        {/* moutain 1 */}
        <div className="absolute inset-0 -z-10"
        style={{
            backgroundImage: "url(/public/assets/mountain-1.png)",
            backgroundPosition:"bottom",
            backgroundSize:"cover",
        }} 
        />
      </div>
    </section>
  )
}

export default Background
