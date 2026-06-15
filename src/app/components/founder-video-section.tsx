import { Play } from "lucide-react";

export function FounderVideoSection() {
  return (
    <section 
      className="py-[100px]"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-[1280px] mx-auto px-[60px]">
        <div className="space-y-12">
          <h2 
            className="text-[32px] leading-[42px] text-center max-w-4xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 500,
              color: '#222222'
            }}
          >
            Why Now Is the Right Time to Build an Interiors Business with HomeLane
          </h2>
          
          <div className="relative h-[500px] rounded-lg overflow-hidden max-w-5xl mx-auto">
            <img
              src="https://images.unsplash.com/photo-1758691736067-b309ee3ef7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWwlMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzczNDcyNjQxfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Founder explaining the opportunity"
              className="w-full h-full object-cover"
            />
            <div 
              className="absolute inset-0 flex items-center justify-center"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}
            >
              <button
                className="w-20 h-20 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                style={{ backgroundColor: '#E71C24' }}
              >
                <Play className="w-10 h-10 text-white ml-1" fill="white" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              "Interior market shift toward organized brands",
              "Challenges in traditional interior execution",
              "HomeLane's technology and manufacturing ecosystem",
              "Partner opportunity and support"
            ].map((point, index) => (
              <div
                key={index}
                className="p-6 rounded-lg"
                style={{ backgroundColor: '#FAFAFA', border: '1px solid #DDDDDD' }}
              >
                <p 
                  className="text-[14px] leading-[20px]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 500,
                    color: '#212529'
                  }}
                >
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
