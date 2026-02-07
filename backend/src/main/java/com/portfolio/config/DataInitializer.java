package com.portfolio.config;

import com.portfolio.model.*;
import com.portfolio.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PermissionRepository permissionRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private SkillRepository skillRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private PastEmploymentRepository employmentRepository;

    @Autowired
    private CertificationRepository certificationRepository;

    @Override
    public void run(String... args) throws Exception {
        // Create roles
        Role adminRole = createRoleIfNotExists("ROLE_ADMIN", "Administrator role");
        Role userRole = createRoleIfNotExists("ROLE_USER", "User role");

        // Create permissions and map to roles
        createPermissionsAndAssign(adminRole, userRole);

        // Create admin user
        createAdminUserIfNotExists(adminRole);

        // Create portfolio owner profile
        createPortfolioOwnerIfNotExists();

        // Initialize sample data
        if (skillRepository.count() == 0) {
            initializeSkills();
            initializeClients();
            initializeProjects();
            initializeEmployment();
            initializeCertifications();
            System.out.println("✅ Sample data initialized successfully!");
        }
    }

    private Role createRoleIfNotExists(String roleName, String description) {
        return roleRepository.findByRoleName(roleName).orElseGet(() -> {
            Role role = new Role();
            role.setRoleName(roleName);
            role.setDescription(description);
            return roleRepository.save(role);
        });
    }

    private void createPermissionsAndAssign(Role adminRole, Role userRole) {
        Permission manageProjects = createPermissionIfNotExists("MANAGE_PROJECTS", "Create/update/delete projects");
        Permission manageClients = createPermissionIfNotExists("MANAGE_CLIENTS", "Create/update/delete clients");
        Permission manageSkills = createPermissionIfNotExists("MANAGE_SKILLS", "Create/update/delete skills");
        Permission manageEmployment = createPermissionIfNotExists("MANAGE_EMPLOYMENT", "Create/update/delete employment history");
        Permission viewAnalytics = createPermissionIfNotExists("VIEW_ANALYTICS", "View analytics dashboard");
        Permission manageUsers = createPermissionIfNotExists("MANAGE_USERS", "Manage user access");

        adminRole.getPermissions().addAll(List.of(
            manageProjects, manageClients, manageSkills, manageEmployment, viewAnalytics, manageUsers
        ));
        userRole.getPermissions().add(viewAnalytics);

        roleRepository.save(adminRole);
        roleRepository.save(userRole);
    }

    private Permission createPermissionIfNotExists(String name, String description) {
        return permissionRepository.findByPermissionName(name).orElseGet(() -> {
            Permission permission = new Permission();
            permission.setPermissionName(name);
            permission.setDescription(description);
            return permissionRepository.save(permission);
        });
    }

    private void createAdminUserIfNotExists(Role adminRole) {
        if (userRepository.findByEmail("admin@portfolio.com").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@portfolio.com");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));
            admin.setFullName("Admin User");
            admin.setRoles(Set.of(adminRole));
            userRepository.save(admin);
            System.out.println("✅ Admin user created: admin@portfolio.com / admin123");
        }
    }

    private void createPortfolioOwnerIfNotExists() {
        if (userRepository.findByEmail("john.anderson@portfolio.com").isEmpty()) {
            User owner = new User();
            owner.setUsername("johndev");
            owner.setEmail("john.anderson@portfolio.com");
            owner.setPasswordHash(passwordEncoder.encode("portfolio123"));
            owner.setFullName("John Anderson");
            owner.setBio("Full-Stack Developer specializing in enterprise applications and modern web technologies. Passionate about creating scalable, maintainable solutions.");
            owner.setProfileImageUrl("https://api.dicebear.com/7.x/avataaars/svg?seed=John");
            owner.setContactNumber("+1 (555) 123-4567");
            owner.setLocation("San Francisco, CA");
            owner.setAge(28);
            owner.setResumeUrl("/resume.pdf");
            
            Role userRole = roleRepository.findByRoleName("ROLE_USER").orElseThrow();
            owner.setRoles(Set.of(userRole));
            userRepository.save(owner);
            System.out.println("✅ Portfolio owner created: john.anderson@portfolio.com");
        }
    }

    private void initializeSkills() {
        List<Skill> skills = Arrays.asList(
            createSkill("Java", "Backend", 95, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"),
            createSkill("Spring Boot", "Backend", 92, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg"),
            createSkill("React", "Frontend", 90, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"),
            createSkill("Angular", "Frontend", 85, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg"),
            createSkill("Node.js", "Backend", 88, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"),
            createSkill("Python", "Backend", 87, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"),
            createSkill("MySQL", "Database", 90, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"),
            createSkill("PostgreSQL", "Database", 88, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"),
            createSkill("MongoDB", "Database", 85, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"),
            createSkill("Docker", "DevOps", 86, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"),
            createSkill("Kubernetes", "DevOps", 80, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg"),
            createSkill("AWS", "Cloud", 84, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg"),
            createSkill("TypeScript", "Frontend", 89, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"),
            createSkill("GraphQL", "Backend", 82, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg"),
            createSkill("Redis", "Database", 83, "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg")
        );
        skillRepository.saveAll(skills);
        System.out.println("✅ Skills initialized: " + skills.size());
    }

    private Skill createSkill(String name, String category, int proficiencyLevel, String iconUrl) {
        Skill skill = new Skill();
        skill.setName(name);
        skill.setCategory(category);
        skill.setProficiencyLevel(proficiencyLevel);
        skill.setIconUrl(iconUrl);
        return skill;
    }

    private void initializeClients() {
        List<Client> clients = Arrays.asList(
            createClient("Google", "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png", 
                "https://www.google.com", "Technology giant specializing in Internet-related services and products", "Technology"),
            createClient("Amazon", "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
                "https://www.amazon.com", "E-commerce and cloud computing company", "E-Commerce"),
            createClient("Microsoft", "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
                "https://www.microsoft.com", "Multinational technology corporation", "Technology"),
            createClient("OpenAI", "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
                "https://www.openai.com", "AI research and deployment company", "Artificial Intelligence")
        );
        clientRepository.saveAll(clients);
        System.out.println("✅ Clients initialized: " + clients.size());
    }

    private Client createClient(String name, String logoUrl, String websiteUrl, String description, String industry) {
        Client client = new Client();
        client.setName(name);
        client.setLogoUrl(logoUrl);
        client.setWebsiteUrl(websiteUrl);
        client.setDescription(description);
        client.setIndustry(industry);
        return client;
    }

    private void initializeProjects() {
        Client google = clientRepository.findAll().stream().filter(c -> c.getName().equals("Google")).findFirst().orElse(null);
        Client amazon = clientRepository.findAll().stream().filter(c -> c.getName().equals("Amazon")).findFirst().orElse(null);
        Client microsoft = clientRepository.findAll().stream().filter(c -> c.getName().equals("Microsoft")).findFirst().orElse(null);
        Client openai = clientRepository.findAll().stream().filter(c -> c.getName().equals("OpenAI")).findFirst().orElse(null);

        List<Project> projects = Arrays.asList(
            createProject("E-Commerce Platform", "Full-stack e-commerce solution with payment integration, inventory management, and real-time order tracking. Built for scalability and performance.",
                "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80", "https://demo-ecommerce.example.com", "https://github.com/example/ecommerce",
                "Web Application", Arrays.asList("React", "Node.js", "PostgreSQL", "Stripe", "Redis"), google),
            createProject("Healthcare Management System", "Comprehensive patient management system with appointment scheduling, medical records, and telemedicine capabilities.",
                "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80", "https://demo-healthcare.example.com", "https://github.com/example/healthcare",
                "Enterprise Application", Arrays.asList("Angular", "Spring Boot", "MySQL", "WebRTC", "Docker"), amazon),
            createProject("Real-Time Analytics Dashboard", "High-performance analytics platform processing millions of events per day with real-time visualization and alerts.",
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", "https://demo-analytics.example.com", "https://github.com/example/analytics",
                "Data Analytics", Arrays.asList("React", "Python", "Apache Kafka", "MongoDB", "D3.js"), microsoft),
            createProject("AI Content Generator", "AI-powered content creation tool using advanced NLP models for generating marketing copy, blog posts, and social media content.",
                "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80", "https://demo-ai-content.example.com", "https://github.com/example/ai-content",
                "AI/ML Application", Arrays.asList("React", "FastAPI", "OpenAI API", "Redis", "PostgreSQL"), openai),
            createProject("Project Management Tool", "Collaborative project management platform with Kanban boards, Gantt charts, time tracking, and team collaboration features.",
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80", "https://demo-pm.example.com", "https://github.com/example/pm-tool",
                "Productivity Tool", Arrays.asList("Vue.js", "Node.js", "MongoDB", "Socket.io", "AWS"), google),
            createProject("Cryptocurrency Trading Bot", "Automated trading bot with machine learning algorithms for market analysis and trade execution across multiple exchanges.",
                "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80", "https://demo-crypto-bot.example.com", "https://github.com/example/crypto-bot",
                "FinTech", Arrays.asList("Python", "TensorFlow", "Redis", "WebSocket", "Docker"), null)
        );
        projectRepository.saveAll(projects);
        System.out.println("✅ Projects initialized: " + projects.size());
    }

    private Project createProject(String title, String description, String thumbnailUrl, String liveDemoUrl, 
                                  String sourceCodeUrl, String category, List<String> technologies, Client client) {
        Project project = new Project();
        project.setTitle(title);
        project.setDescription(description);
        project.setThumbnailUrl(thumbnailUrl);
        project.setLiveDemoUrl(liveDemoUrl);
        project.setSourceCodeUrl(sourceCodeUrl);
        project.setCategory(category);
        project.setTechnologies(technologies);
        project.setClient(client);
        return project;
    }

    private void initializeEmployment() {
        List<PastEmployment> employments = Arrays.asList(
            createEmployment("Tech Innovations Inc.", "Senior Full-Stack Developer", LocalDate.of(2022, 6, 1), null, true,
                "Leading development of enterprise applications using modern tech stack. Architected microservices infrastructure serving 1M+ users.",
                Arrays.asList(
                    "Design and implement scalable microservices architecture",
                    "Lead team of 5 developers in agile development cycles",
                    "Optimize application performance reducing load time by 60%",
                    "Implement CI/CD pipelines using Jenkins and Docker"
                )),
            createEmployment("Digital Solutions Corp", "Full-Stack Developer", LocalDate.of(2020, 3, 15), LocalDate.of(2022, 5, 31), false,
                "Developed and maintained multiple client-facing web applications. Collaborated with cross-functional teams to deliver high-quality solutions.",
                Arrays.asList(
                    "Built responsive web applications using React and Node.js",
                    "Integrated third-party APIs and payment gateways",
                    "Conducted code reviews and mentored junior developers",
                    "Reduced bug reports by 40% through comprehensive testing"
                )),
            createEmployment("StartupHub Labs", "Junior Software Engineer", LocalDate.of(2019, 1, 10), LocalDate.of(2020, 3, 10), false,
                "Started career working on innovative startup projects. Gained expertise in full-stack development and agile methodologies.",
                Arrays.asList(
                    "Developed features for SaaS platform using Vue.js and Python",
                    "Collaborated with product team to define requirements",
                    "Wrote unit and integration tests achieving 85% coverage",
                    "Participated in daily standups and sprint planning"
                ))
        );
        employmentRepository.saveAll(employments);
        System.out.println("✅ Employment history initialized: " + employments.size());
    }

    private PastEmployment createEmployment(String companyName, String jobRole, LocalDate startDate, LocalDate endDate,
                                           boolean isCurrent, String description, List<String> responsibilities) {
        PastEmployment employment = new PastEmployment();
        employment.setCompanyName(companyName);
        employment.setJobRole(jobRole);
        employment.setStartDate(startDate);
        employment.setEndDate(endDate);
        employment.setIsCurrent(isCurrent);
        employment.setDescription(description);
        employment.setResponsibilities(responsibilities);
        return employment;
    }

    private void initializeCertifications() {
        List<Certification> certifications = Arrays.asList(
            createCertification("AWS Certified Solutions Architect", "Amazon Web Services", LocalDate.of(2023, 8, 15), "#"),
            createCertification("Oracle Certified Professional, Java SE 11 Developer", "Oracle", LocalDate.of(2023, 3, 22), "#"),
            createCertification("Certified Kubernetes Administrator", "Cloud Native Computing Foundation", LocalDate.of(2024, 1, 10), "#"),
            createCertification("Professional Scrum Master I", "Scrum.org", LocalDate.of(2022, 11, 5), "#")
        );
        certificationRepository.saveAll(certifications);
        System.out.println("✅ Certifications initialized: " + certifications.size());
    }

    private Certification createCertification(String name, String issuer, LocalDate date, String credentialUrl) {
        Certification certification = new Certification();
        certification.setName(name);
        certification.setIssuer(issuer);
        certification.setDate(date);
        certification.setCredentialUrl(credentialUrl);
        return certification;
    }
}
