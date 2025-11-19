import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import projectImage from "@/assets/project-abstract.jpg";

export const Projects = () => {
  const projects = [
    {
      title: "JBank",
      description: "Automated personnel management program in the banking sector.",
      image: projectImage,
      technologies: ["Java", "SceneBuilder", "PostgreSQL", "MS SQL"],
      //liveUrl: "https://example.com",
      githubUrl: "https://github.com/Maikalhub/JBank"
    },
    {
      title: "MyCar",
      description: "Automated car rental program.",
      image: projectImage,
      technologies: ["C++", "C#", "Python", "MySQL", "MS SQL", "WinForms"],
      //liveUrl: "https://example.com",
      githubUrl: "https://github.com/Maikalhub/MyCar"
    },
    {
      title: "Tasklist",
      description: "An interactive web-application for recording and editing notes.",
      image: projectImage,
      technologies: ["JavaScript", "React", "Context API", "HTML/CSS", "Vite", "SWC"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/Maikalhub/Tasklist"
    },
    {
      title: "Store",
      description: "Interactive web application for sale.",
      image: projectImage,
      technologies: ["JavaScript", "React", "HTML/CSS", "Context API", "MySQL", "Vite"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/Maikalhub/Store"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of recent work demonstrating technical expertise and creative problem-solving.
          </p>
        </div>

        <div className="overflow-x-auto">
          <div className="flex gap-8 pb-6 min-w-max">
            {projects.map((project, index) => (
              <Card key={index} className="group bg-card border-border hover:shadow-card transition-all duration-300 hover:scale-105 overflow-hidden flex-shrink-0 w-96">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-foreground">{project.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary"
                      className="bg-secondary/50 text-secondary-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    variant="default" 
                    size="sm" 
                    asChild
                    className="flex-1"
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    asChild
                    className="flex-1 border-primary/50 hover:border-primary"
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                </div>
              </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};