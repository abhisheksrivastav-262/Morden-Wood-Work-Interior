import { customFurniture } from "@/lib/site-images";
import { createFileRoute } from "@tanstack/react-router";
import { ContactCta, ContentSection, HeroPage, ProjectGallery } from "@/components/page-content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      {
        title: "Interior & Woodwork Gallery | Morden Wood Work & Interior",
      },
      {
        name: "description",
        content:
          "Explore representative inspiration for living rooms, bedrooms, modular kitchens, custom woodwork, wardrobes and false ceilings.",
      },
      {
        property: "og:title",
        content: "Project Gallery | Morden Wood Work & Interior",
      },
      { property: "og:description", content: "Interior, carpentry and renovation inspiration." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const videos = [
    { src: "/videos/business-project-1.mp4", title: "Woodwork project video 1" },
    { src: "/videos/business-project-2.mp4", title: "Woodwork project video 2" },
    { src: "/videos/business-project-3.mp4", title: "Woodwork project video 3" },
    { src: "/videos/business-project-4.mp4", title: "Woodwork project video 4" },
  ];
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroPage
        eyebrow="PROJECT GALLERY"
        title="Ideas for considered interiors."
        description="Browse a selection of interior and woodwork inspiration across rooms, materials and finishes. Use the filters to explore by category."
        image={customFurniture.url}
        imageAlt="Warm handcrafted timber furniture and joinery inspiration"
        breadcrumb={[{ label: "Projects" }]}
      />
      <ContentSection eyebrow="SELECTED SPACES" title="Explore by room and detail">
        <ProjectGallery />
      </ContentSection>
      <ContentSection eyebrow="FROM OUR WORKSHOP" title="Watch our work in motion" tone="warm">
        <p className="mb-6 max-w-2xl text-sm leading-6 text-muted-foreground">Swipe to browse the videos. Tap play to watch with the original audio; use the player controls to adjust sound.</p>
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-5 sm:mx-0 sm:px-0" aria-label="Scrollable project videos">
          {videos.map((video, index) => (
            <article key={video.src} className="w-[min(84vw,26rem)] shrink-0 snap-start overflow-hidden border border-border bg-card sm:w-[min(48vw,30rem)] lg:w-[calc((100%-2rem)/3)]">
              <video className="aspect-video w-full bg-ink object-contain" controls playsInline preload="metadata" aria-label={video.title}>
                <source src={video.src} type="video/mp4" />
                Your browser does not support video playback.
              </video>
              <p className="px-4 py-3 text-sm font-semibold text-foreground">Project video {index + 1}</p>
            </article>
          ))}
        </div>
      </ContentSection>
      <ContactCta
        title="Have a reference in mind?"
        text="Share an image or describe the space and talk through what could work for your project."
      />
    </main>
  );
}
