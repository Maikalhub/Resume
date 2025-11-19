import { Card, CardContent } from "@/components/ui/card";
import { Code2, Lightbulb, Users, Zap } from "lucide-react";

export const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code that stands the test of time."
    },
    {
      icon: Lightbulb,
      title: "Creative Solutions",
      description: "Turning complex problems into elegant, user-friendly digital experiences."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with teams to deliver projects that exceed expectations."
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Building fast, optimized applications that provide seamless user experiences."
    }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate web developer with expertise in modern technologies and a love for creating 
            exceptional digital experiences that make a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              Building the Future, One Line at a Time
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              With over 5 years of experience in web development, I specialize in creating 
              robust, scalable applications using cutting-edge technologies. My journey began 
              with a curiosity about how websites work, and it has evolved into a passion for 
              crafting digital solutions that solve real-world problems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in the power of clean code, intuitive design, and seamless user experiences. 
              Whether working on complex web applications or simple landing pages, I approach 
              every project with attention to detail and a commitment to excellence.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <Card key={index} className="bg-card border-border hover:shadow-card transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <item.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold mb-2 text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};