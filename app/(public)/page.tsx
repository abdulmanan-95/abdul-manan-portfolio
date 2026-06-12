import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Github, ExternalLink, Award } from 'lucide-react';
import connectDB from '@/lib/db';
import Project from '@/models/Project';
import Blog from '@/models/Blog';
import Certificate from '@/models/Certificate';

async function getFeaturedData() {
  try {
    await connectDB();

    const [featuredProjects, latestBlogs, certificates] = await Promise.all([
      Project.find({ featured: true }).limit(3).lean(),
      Blog.find({ published: true }).sort({ publishedAt: -1 }).limit(3).lean(),
      Certificate.find().limit(3).lean(),
    ]);

    return {
      featuredProjects: JSON.parse(JSON.stringify(featuredProjects || [])),
      latestBlogs: JSON.parse(JSON.stringify(latestBlogs || [])),
      certificates: JSON.parse(JSON.stringify(certificates || [])),
    };
  } catch (error) {
    console.error("DB Error:", error);

    return {
      featuredProjects: [],
      latestBlogs: [],
      certificates: [],
    };
  }
}

export default async function HomePage() {
  const { featuredProjects, latestBlogs, certificates } = await getFeaturedData();

  return (
    <div className="container mx-auto px-4 py-16">

      {/* HERO */}
      <section className="text-center py-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan to-ieee-purple bg-clip-text text-transparent">
          Abdul Manan
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Electrical Engineer & Developer
        </p>
      </section>

      {/* PROJECTS */}
      <section className="py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {(featuredProjects ?? []).map((project: any) => (
            <Card key={project?._id?.toString?.() || project._id} className="hover:shadow-lg transition-shadow">

              <CardHeader>
                <CardTitle>{project?.title || "No Title"}</CardTitle>
                <CardDescription>{project?.description || ""}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {(project?.techStack ?? []).slice(0, 3).map((tech: string, i: number) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-cyan/10 text-cyan text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  {project?.githubUrl && (
                    <Link href={project.githubUrl}>
                      <Button size="sm" variant="ghost">
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </Button>
                    </Link>
                  )}

                  {project?.liveUrl && (
                    <Link href={project.liveUrl}>
                      <Button size="sm" variant="ghost">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Live
                      </Button>
                    </Link>
                  )}
                </div>

              </CardContent>
            </Card>
          ))}

        </div>
      </section>

      {/* BLOGS */}
      <section className="py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Latest Blog Posts
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {(latestBlogs ?? []).length > 0 ? (
            latestBlogs.map((blog: any) => (
              <Card key={blog?._id?.toString?.() || blog._id} className="hover:shadow-lg transition-shadow">

                <CardHeader>
                  <CardTitle>{blog?.title || "No Title"}</CardTitle>
                  <CardDescription>{blog?.excerpt || ""}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {blog?.readTime || 0} min read
                    </span>

                    <Link href={`/blog/${blog?.slug || "#"}`}>
                      <Button size="sm" variant="ghost">
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>

              </Card>
            ))
          ) : (
            <p className="text-center col-span-full text-gray-500">
              No blogs found
            </p>
          )}

        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {(certificates ?? []).length > 0 ? (
            certificates.map((cert: any) => (
              <Card key={cert?._id?.toString?.() || cert._id} className="hover:shadow-lg transition-shadow">

                <CardHeader>
                  <div className="flex items-start gap-3">
                    <Award className="h-6 w-6 text-cyan flex-shrink-0 mt-1" />
                    <div>
                      <CardTitle className="text-lg">
                        {cert?.title || "No Title"}
                      </CardTitle>
                      <CardDescription>
                        {cert?.issuer || "Unknown Issuer"}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-gray-500">
                    Issued:{" "}
                    {cert?.issueDate
                      ? new Date(cert.issueDate).toLocaleDateString()
                      : "N/A"}
                  </p>
                </CardContent>

              </Card>
            ))
          ) : (
            <p className="text-center col-span-full text-gray-500">
              No certificates found
            </p>
          )}

        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Let's Work Together
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Interested in collaborating? Feel free to reach out!
        </p>

        <Link href="/contact">
          <Button size="lg">
            Contact Me <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </section>

    </div>
  );
}