export function LoveStorySection() {
  const stories = [
    {
      year: "2018",
      title: "Pertama Bertemu",
      description: "Kami pertama kali bertemu di acara kampus. Saat itu kami tidak menyangka bahwa pertemuan ini akan menjadi awal dari perjalanan cinta kami."
    },
    {
      year: "2019",
      title: "Mulai Mengenal",
      description: "Setelah beberapa kali bertemu di berbagai kesempatan, kami mulai saling mengenal lebih dalam dan menemukan banyak kesamaan."
    },
    {
      year: "2020",
      title: "Menjadi Sepasang Kekasih",
      description: "Tahun yang penuh tantangan, namun justru semakin memperkuat hubungan kami. Kami resmi menjadi sepasang kekasih."
    },
    {
      year: "2024",
      title: "Lamaran",
      description: "Dengan restu kedua orang tua, kami memutuskan untuk melanjutkan hubungan ke jenjang yang lebih serius."
    },
    {
      year: "2025",
      title: "Menikah",
      description: "InsyaAllah, kami akan menyatukan cinta kami dalam ikatan pernikahan yang suci dan membangun keluarga sakinah mawaddah warahmah."
    }
  ]

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-muted-foreground tracking-widest uppercase text-sm mb-2">
            Cerita Kami
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground">
            Love Story
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px h-full w-0.5 bg-border" />
            
            {stories.map((story, index) => (
              <div 
                key={story.year}
                className={`relative flex items-center mb-12 last:mb-0 ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <div 
                  className={`w-5/12 ${
                    index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"
                  }`}
                >
                  <div className="bg-card p-6 rounded-lg shadow-md border border-border">
                    <span className="text-primary font-display text-xl mb-2 block">
                      {story.year}
                    </span>
                    <h3 className="font-display text-lg text-foreground mb-2">
                      {story.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
