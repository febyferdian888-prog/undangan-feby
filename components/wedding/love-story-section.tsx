import { Heart } from "lucide-react"

export function LoveStorySection() {
  const stories = [
    {
      year: "2020",
      title: "Pertama Bertemu",
      description: "Pertemuan pertama yang tak terduga, menjadi awal dari segalanya.",
    },
    {
      year: "2021",
      title: "Mulai Dekat",
      description: "Seiring waktu, kedekatan kami semakin terjalin erat.",
    },
    {
      year: "2023",
      title: "Menjalin Hubungan",
      description: "Kami memutuskan untuk menjalani hubungan yang lebih serius.",
    },
    {
      year: "2024",
      title: "Lamaran",
      description: "Dengan restu keluarga, kami melangkah ke jenjang yang lebih tinggi.",
    },
  ]

  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-display text-primary mb-2">
            Cerita Cinta Kami
          </h2>
          <p className="text-muted-foreground">Perjalanan cinta kami berdua</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-primary/20 transform md:-translate-x-1/2" />

          <div className="space-y-8">
            {stories.map((story, index) => (
              <div
                key={story.year}
                className={`relative flex items-start gap-4 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1/2 mt-1.5" />

                {/* Content */}
                <div
                  className={`ml-10 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                >
                  <div className="bg-card p-4 rounded-lg shadow-sm">
                    <span className="text-primary font-display text-lg">{story.year}</span>
                    <h3 className="font-display text-foreground mt-1">{story.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2">
                      {story.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-12">
          <div className="h-px w-20 bg-primary/30" />
          <Heart className="w-5 h-5 text-primary fill-primary/20" />
          <div className="h-px w-20 bg-primary/30" />
        </div>
      </div>
    </section>
  )
}
