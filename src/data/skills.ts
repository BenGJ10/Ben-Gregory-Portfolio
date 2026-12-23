import * as I from '../assets/icons/brands';
import type { BrandIcon } from '../assets/icons/brands';

export type Skill = { name: string; icon?: BrandIcon };
export type SkillGroup = { label: string; skills: Skill[] };

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    skills: [
      { name: 'Java', icon: I.openjdk },
      { name: 'C++', icon: I.cplusplus },
      { name: 'C', icon: I.c },
      { name: 'Go', icon: I.go },
      { name: 'Bash', icon: I.gnubash },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Spring Boot', icon: I.springboot },
      { name: 'Spring Security', icon: I.springsecurity },
      { name: 'Hibernate / JPA', icon: I.hibernate },
      { name: 'MySQL', icon: I.mysql },
      { name: 'PostgreSQL', icon: I.postgresql },
      { name: 'Redis', icon: I.redis },
      { name: 'Kafka', icon: I.apachekafka },
    ],
  },
  {
    label: 'AWS',
    skills: [
      { name: 'EC2', icon: I.amazonec2 },
      { name: 'S3', icon: I.amazons3 },
      { name: 'ECS', icon: I.amazonecs },
      { name: 'EKS', icon: I.amazoneks },
      { name: 'RDS', icon: I.amazonrds },
      { name: 'DynamoDB', icon: I.amazondynamodb },
      { name: 'Lambda', icon: I.awslambda },
      { name: 'API Gateway', icon: I.amazonapigateway },
      { name: 'Cognito', icon: I.amazoncognito },
      { name: 'CloudWatch', icon: I.amazoncloudwatch },
      { name: 'IAM', icon: I.amazoniam },
      { name: 'Route 53', icon: I.amazonroute53 },
    ],
  },
  {
    label: 'DevOps',
    skills: [
      { name: 'Docker', icon: I.docker },
      { name: 'Kubernetes', icon: I.kubernetes },
      { name: 'Terraform', icon: I.terraform },
      { name: 'Jenkins', icon: I.jenkins },
      { name: 'Prometheus', icon: I.prometheus },
      { name: 'Grafana', icon: I.grafana },
      { name: 'RHEL', icon: I.redhat },
    ],
  },
  {
    label: 'Tools',
    skills: [
      { name: 'Git', icon: I.git },
      { name: 'GitHub', icon: I.github },
      { name: 'Postman', icon: I.postman },
      { name: 'IntelliJ IDEA', icon: I.intellijidea },
      { name: 'Maven', icon: I.apachemaven },
      { name: 'Claude', icon: I.claude },
    ],
  },
];

export const SOFT_SKILLS = ['Leadership', 'Clear communication', 'Ownership', 'Resilience', 'Adaptability'];
