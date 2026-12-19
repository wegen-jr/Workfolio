import "dotenv/config";
import { prisma } from "../src/lib/prisma";

const technologyGroups: Record<string, string[]> = {
  "Programming Language": [
    "JavaScript", "TypeScript", "Python", "Java", "C", "C++", "C#",
    "Go", "Rust", "PHP", "Ruby", "Swift", "Kotlin", "Dart", "R",
    "Scala", "Elixir", "SQL", "Bash", "PowerShell",
  ],

  Frontend: [
    "React", "Next.js", "Vue.js", "Nuxt.js", "Angular", "Svelte",
    "SvelteKit", "Astro", "Remix", "Gatsby", "Vite", "Webpack",
    "Rollup", "Parcel", "Tailwind CSS", "Bootstrap", "Sass", "Less",
    "Material UI", "Chakra UI", "shadcn/ui",
  ],

  Backend: [
    "Node.js", "Express.js", "NestJS", "Fastify", "Hono", "Django",
    "Flask", "FastAPI", "Ruby on Rails", "Laravel", "Symfony",
    "Spring Boot", "ASP.NET Core", "Gin", "Fiber", "Actix", "Phoenix",
    "GraphQL", "Apollo Server", "tRPC", "Prisma", "Drizzle ORM",
    "TypeORM", "Sequelize", "Mongoose", "SQLAlchemy", "Hibernate",
    ".NET", "Bun",
  ],

  Mobile: [
    "React Native", "Expo", "Flutter", "Android SDK",
    "Jetpack Compose", "SwiftUI", "Ionic", "Capacitor",
    ".NET MAUI", "NativeScript", "Kotlin Multiplatform", "Unity",
    "Godot",
  ],

  Database: [
    "PostgreSQL", "MySQL", "SQLite", "Microsoft SQL Server",
    "Oracle Database", "MongoDB", "Redis", "Apache Cassandra",
    "DynamoDB", "Firebase Firestore", "Supabase", "CockroachDB",
    "MariaDB", "Elasticsearch", "OpenSearch", "Neo4j", "InfluxDB",
    "ClickHouse", "Snowflake", "BigQuery", "PlanetScale", "Neon",
    "DuckDB", "CouchDB",
  ],

  Cloud: [
    "AWS", "Microsoft Azure", "Google Cloud Platform", "Cloudflare",
    "Vercel", "Netlify", "Render", "Railway", "Fly.io",
    "DigitalOcean", "Heroku", "Firebase", "Appwrite",
    "Oracle Cloud", "IBM Cloud",
  ],

  "DevOps & Infrastructure": [
    "Docker", "Kubernetes", "Podman", "Terraform", "Ansible",
    "Pulumi", "Helm", "Jenkins", "GitHub Actions", "GitLab CI",
    "CircleCI", "Argo CD", "Prometheus", "Grafana", "Nginx",
    "Apache HTTP Server", "Apache Kafka", "RabbitMQ", "Linux",
    "Git", "GitHub", "GitLab", "Bitbucket", "OpenTelemetry",
    "Vault", "Packer", "Vagrant",
  ],

  Testing: [
    "Jest", "Vitest", "Mocha", "Chai", "Cypress", "Playwright",
    "Selenium", "Testing Library", "Pytest", "JUnit", "NUnit",
    "Postman", "k6", "Appium",
  ],

  "AI & Data Science": [
    "TensorFlow", "PyTorch", "Keras", "scikit-learn", "Hugging Face",
    "OpenAI API", "LangChain", "LlamaIndex", "Pandas", "NumPy",
    "Matplotlib", "Apache Spark", "Apache Airflow", "dbt",
    "Jupyter Notebook", "XGBoost", "LightGBM", "OpenCV", "ONNX",
    "MLflow",
  ],

  "Design & Other": [
    "Figma", "Sketch", "Canva", "Blender", "Unreal Engine",
    "WebAssembly", "WebRTC", "Socket.IO", "gRPC", "OpenAPI",
    "Swagger", "OAuth 2.0", "JWT", "Storybook", "D3.js",
    "Three.js", "Electron",
  ],
};

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/\+/g, "plus")
    .replace(/#/g, "sharp")
    .replace(/\./g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

async function main() {
  const technologies = Object.entries(technologyGroups).flatMap(
    ([category, names]) =>
      names.map((name) => ({
        name,
        slug: slugify(name),
        category,
      }))
  );

  if (technologies.length !== 200) {
    throw new Error(
      `Expected 200 technologies, found ${technologies.length}`
    );
  }

  for (const technology of technologies) {
    await prisma.technology.upsert({
      where: { slug: technology.slug },
      update: {
        name: technology.name,
        category: technology.category,
      },
      create: technology,
    });
  }

  console.log(`Successfully seeded ${technologies.length} technologies.`);
}

main()
  .catch((error) => {
    console.error("Technology seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
