import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Cloud, Server, Globe, Shield, Zap, Database } from 'lucide-react';

export const DeploymentView: React.FC = () => {
  const [selectedDeployment, setSelectedDeployment] = useState('architecture');

  const deploymentSections = [
    {
      id: 'architecture',
      title: 'Multi-Region Architecture',
      icon: <Globe className="h-5 w-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="p-4 bg-blue-900/20 border-blue-500/30">
              <div className="flex items-center space-x-2 mb-3">
                <Cloud className="h-5 w-5 text-blue-400" />
                <h4 className="font-semibold">Americas (Primary)</h4>
              </div>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• US-East-1 (N. Virginia) - Primary</li>
                <li>• US-West-2 (Oregon) - Backup</li>  
                <li>• Canada Central - Compliance</li>
                <li>• Brazil South - LGPD Compliance</li>
              </ul>
            </Card>
            
            <Card className="p-4 bg-green-900/20 border-green-500/30">
              <div className="flex items-center space-x-2 mb-3">
                <Globe className="h-5 w-5 text-green-400" />
                <h4 className="font-semibold">Europe</h4>
              </div>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• EU-West-1 (Ireland) - Primary</li>
                <li>• EU-Central-1 (Frankfurt) - Backup</li>
                <li>• UK South (London) - Post-Brexit</li>
                <li>• EU-North-1 (Stockholm) - Cold storage</li>
              </ul>
            </Card>
            
            <Card className="p-4 bg-purple-900/20 border-purple-500/30">
              <div className="flex items-center space-x-2 mb-3">
                <Server className="h-5 w-5 text-purple-400" />
                <h4 className="font-semibold">Asia-Pacific</h4>
              </div>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• AP-Southeast-1 (Singapore) - Hub</li>
                <li>• AP-Northeast-1 (Tokyo) - Primary</li>
                <li>• AP-South-1 (Mumbai) - Secondary</li>
                <li>• AP-Southeast-2 (Sydney) - Oceania</li>
              </ul>
            </Card>
          </div>
          
          <div className="bg-gray-800/50 rounded-lg p-6">
            <h4 className="text-lg font-semibold mb-4">Traffic Routing & Failover Strategy</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-green-400 mb-2">Load Balancing</h5>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Geographic routing with AWS Route 53</li>
                  <li>• Health checks every 30 seconds</li>
                  <li>• Automatic failover in &lt;60 seconds</li>
                  <li>• Weighted routing for A/B testing</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium text-blue-400 mb-2">Disaster Recovery</h5>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• RTO: 15 minutes for critical services</li>
                  <li>• RPO: 1 minute for transaction data</li>
                  <li>• Cross-region database replication</li>
                  <li>• Automated backup verification</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'scaling',
      title: 'Auto-Scaling Strategy', 
      icon: <Zap className="h-5 w-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-4">
              <h4 className="font-semibold mb-3 flex items-center">
                <Zap className="h-4 w-4 mr-2 text-yellow-400" />
                Horizontal Pod Autoscaler (HPA)
              </h4>
              <pre className="bg-gray-900/50 rounded p-3 text-xs overflow-auto">
<code className="text-green-400">{`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: nlp-analyzer-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: nlp-analyzer
  minReplicas: 5
  maxReplicas: 100
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
  - type: Pods
    pods:
      metric:
        name: requests_per_second
      target:
        type: AverageValue
        averageValue: "100"
  behavior:
    scaleUp:
      stabilizationWindowSeconds: 60
      policies:
      - type: Percent
        value: 100
        periodSeconds: 60
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
      - type: Percent
        value: 10
        periodSeconds: 60`}</code>
              </pre>
            </Card>
            
            <Card className="p-4">
              <h4 className="font-semibold mb-3 flex items-center">
                <Database className="h-4 w-4 mr-2 text-cyan-400" />
                Vertical Pod Autoscaler (VPA)
              </h4>
              <pre className="bg-gray-900/50 rounded p-3 text-xs overflow-auto">
<code className="text-blue-400">{`apiVersion: autoscaling.k8s.io/v1
kind: VerticalPodAutoscaler
metadata:
  name: llm-generator-vpa
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: llm-generator
  updatePolicy:
    updateMode: "Auto"
  resourcePolicy:
    containerPolicies:
    - containerName: llm-generator
      maxAllowed:
        cpu: 8
        memory: 32Gi
      minAllowed:
        cpu: 500m
        memory: 2Gi
      controlledResources: 
      - cpu
      - memory`}</code>
              </pre>
            </Card>
          </div>
          
          <Card className="p-4">
            <h4 className="font-semibold mb-3">Scaling Triggers & Thresholds</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-red-900/20 border border-red-500/30 rounded p-3">
                <h5 className="font-medium text-red-400 mb-2">High Load Triggers</h5>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>• CPU &gt; 70% for 2 minutes</li>
                  <li>• Memory &gt; 80% for 1 minute</li>
                  <li>• Queue depth &gt; 1000 messages</li>
                  <li>• Response time &gt; 800ms</li>
                </ul>
              </div>
              <div className="bg-yellow-900/20 border border-yellow-500/30 rounded p-3">
                <h5 className="font-medium text-yellow-400 mb-2">Predictive Scaling</h5>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>• ML-based traffic prediction</li>
                  <li>• Time-of-day scaling patterns</li>
                  <li>• Seasonal demand forecasting</li>
                  <li>• Business event-driven scaling</li>
                </ul>
              </div>
              <div className="bg-green-900/20 border border-green-500/30 rounded p-3">
                <h5 className="font-medium text-green-400 mb-2">Scale-Down Protection</h5>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>• 5-minute stabilization window</li>
                  <li>• Minimum 10% instance buffer</li>
                  <li>• Graceful connection draining</li>
                  <li>• PDB ensures availability</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      )
    },
    {
      id: 'monitoring',
      title: 'Monitoring & Observability',
      icon: <Shield className="h-5 w-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-4 bg-blue-900/20 border-blue-500/30">
              <h4 className="font-semibold mb-3">Application Metrics</h4>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>• <strong>Response Time:</strong> P50, P95, P99 latencies</li>
                <li>• <strong>Throughput:</strong> Requests per second</li>
                <li>• <strong>Error Rates:</strong> 4xx, 5xx, timeout errors</li>
                <li>• <strong>Queue Metrics:</strong> Depth, processing time</li>
                <li>• <strong>Model Performance:</strong> Accuracy, confidence scores</li>
                <li>• <strong>Translation Quality:</strong> BLEU scores, back-translation similarity</li>
              </ul>
            </Card>
            
            <Card className="p-4 bg-green-900/20 border-green-500/30">
              <h4 className="font-semibold mb-3">Infrastructure Metrics</h4>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>• <strong>Resource Usage:</strong> CPU, Memory, Disk I/O</li>
                <li>• <strong>Network:</strong> Bandwidth, latency, packet loss</li>
                <li>• <strong>Database:</strong> Query performance, connection pools</li>
                <li>• <strong>Cache Performance:</strong> Hit ratios, eviction rates</li>
                <li>• <strong>Pod Health:</strong> Restarts, OOMKills, readiness</li>
                <li>• <strong>Cluster Metrics:</strong> Node utilization, scheduling</li>
              </ul>
            </Card>
          </div>
          
          <Card className="p-4">
            <h4 className="font-semibold mb-4">Alert Configuration</h4>
            <pre className="bg-gray-900/50 rounded p-3 text-xs overflow-auto">
<code className="text-orange-400">{`# Prometheus AlertManager Rules
groups:
- name: customer-support-alerts
  rules:
  
  # Critical Alerts (Page immediately)
  - alert: HighErrorRate
    expr: rate(http_requests_total{status=~"5.."}[5m]) > 0.05
    for: 2m
    labels:
      severity: critical
      team: ml-platform
    annotations:
      summary: "High error rate detected"
      description: "Error rate is {{ $value }} errors per second"
  
  - alert: ResponseTimeHigh
    expr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) > 1.0
    for: 5m
    labels:
      severity: critical
    annotations:
      summary: "95th percentile response time too high"
  
  # Warning Alerts  
  - alert: MLModelAccuracyDrop
    expr: ml_model_accuracy < 0.90
    for: 10m
    labels:
      severity: warning
    annotations:
      summary: "ML model accuracy has dropped below threshold"
  
  - alert: TranslationQualityDrop
    expr: avg_over_time(translation_bleu_score[1h]) < 0.8
    for: 15m
    labels:
      severity: warning
    annotations:
      summary: "Translation quality has degraded"
      
  # Resource Alerts
  - alert: PodMemoryUsageHigh
    expr: container_memory_usage_bytes / container_spec_memory_limit_bytes > 0.9
    for: 5m
    labels:
      severity: warning
    annotations:
      summary: "Pod memory usage is very high"`}</code>
            </pre>
          </Card>
        </div>
      )
    },
    {
      id: 'security',
      title: 'Security & Compliance',
      icon: <Shield className="h-5 w-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-4 bg-red-900/20 border-red-500/30">
              <h4 className="font-semibold mb-3 flex items-center">
                <Shield className="h-4 w-4 mr-2 text-red-400" />
                GDPR Compliance
              </h4>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>• <strong>Data Minimization:</strong> Only process necessary data</li>
                <li>• <strong>Right to Erasure:</strong> Automated deletion workflows</li>
                <li>• <strong>Data Portability:</strong> Export APIs for customer data</li>
                <li>• <strong>Consent Management:</strong> Granular consent tracking</li>
                <li>• <strong>Breach Notification:</strong> 72-hour reporting system</li>
                <li>• <strong>DPO Integration:</strong> Data Protection Officer workflows</li>
              </ul>
            </Card>
            
            <Card className="p-4 bg-blue-900/20 border-blue-500/30">
              <h4 className="font-semibold mb-3">PII Anonymization Pipeline</h4>
              <pre className="bg-gray-900/50 rounded p-3 text-xs overflow-auto">
<code className="text-cyan-400">{`import re
from typing import Dict, List
import hashlib

class PIIAnonymizer:
    def __init__(self):
        self.patterns = {
            'email': r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b',
            'phone': r'\b\d{3}-\d{3}-\d{4}\b|\b\(\d{3}\)\s?\d{3}-\d{4}\b',
            'ssn': r'\b\d{3}-\d{2}-\d{4}\b',
            'credit_card': r'\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b',
            'name': r'\b[A-Z][a-z]+ [A-Z][a-z]+\b'
        }
    
    def anonymize_text(self, text: str) -> Dict:
        anonymized = text
        detected_pii = []
        
        for pii_type, pattern in self.patterns.items():
            matches = re.findall(pattern, text)
            for match in matches:
                # Generate consistent hash for same PII
                hash_value = hashlib.sha256(match.encode()).hexdigest()[:8]
                placeholder = f"[{pii_type.upper()}_{hash_value}]"
                
                anonymized = anonymized.replace(match, placeholder)
                detected_pii.append({
                    'type': pii_type,
                    'original': match,
                    'placeholder': placeholder
                })
        
        return {
            'anonymized_text': anonymized,
            'detected_pii': detected_pii,
            'pii_detected': len(detected_pii) > 0
        }`}</code>
              </pre>
            </Card>
          </div>
          
          <Card className="p-4">
            <h4 className="font-semibold mb-4">Security Controls</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h5 className="font-medium text-green-400 mb-2">Network Security</h5>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>• VPC with private subnets</li>
                  <li>• WAF with DDoS protection</li>
                  <li>• mTLS for service-to-service</li>
                  <li>• Network policies in K8s</li>
                  <li>• API rate limiting</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium text-blue-400 mb-2">Data Security</h5>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>• Encryption at rest (AES-256)</li>
                  <li>• Encryption in transit (TLS 1.3)</li>
                  <li>• Key management (AWS KMS)</li>
                  <li>• Database encryption</li>
                  <li>• Secure secret management</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium text-purple-400 mb-2">Access Control</h5>
                <ul className="text-xs text-gray-300 space-y-1">
                  <li>• RBAC with least privilege</li>
                  <li>• Multi-factor authentication</li>
                  <li>• Service accounts with rotation</li>
                  <li>• Audit logging</li>
                  <li>• Zero-trust architecture</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-8">
      {/* Deployment Overview */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">Deployment & Scaling Strategy</h2>
        <p className="text-gray-400 max-w-3xl mx-auto">
          Production-grade deployment architecture designed for high availability, 
          auto-scaling, and global distribution with comprehensive monitoring and security.
        </p>
      </div>

      {/* Section Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {deploymentSections.map((section) => (
          <button
            key={section.id}
            onClick={() => setSelectedDeployment(section.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              selectedDeployment === section.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {section.icon}
            <span>{section.title}</span>
          </button>
        ))}
      </div>

      {/* Selected Section Content */}
      <div>
        {deploymentSections.find(s => s.id === selectedDeployment)?.content}
      </div>

      {/* MLOps Pipeline */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-white mb-4">MLOps Pipeline</h3>
        <div className="bg-gray-800/50 rounded-lg p-4">
          <pre className="text-xs overflow-auto">
            <code className="text-green-400">{`# GitHub Actions CI/CD Pipeline
name: ML Model Deployment Pipeline

on:
  push:
    branches: [main]
    paths: [models/**, training/**]

jobs:
  model-validation:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Validate Model Performance
      run: |
        python validate_model.py --threshold 0.90
        python test_cultural_sensitivity.py
        python benchmark_latency.py --max-time 500ms
    
  model-deployment:
    needs: model-validation
    runs-on: ubuntu-latest
    steps:
    - name: Deploy to Staging
      run: |
        kubectl apply -f k8s/staging/
        ./scripts/run_integration_tests.sh
    
    - name: A/B Test Setup
      run: |
        ./scripts/setup_ab_test.sh --traffic-split 5
        ./scripts/monitor_metrics.sh --duration 1h
    
    - name: Production Deployment
      if: success()
      run: |
        kubectl apply -f k8s/production/
        ./scripts/gradual_rollout.sh --step-size 20`}</code>
          </pre>
        </div>
      </Card>

      {/* Performance Targets */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Performance Targets & SLAs</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-green-900/20 border border-green-500/30 rounded p-4 text-center">
            <div className="text-2xl font-bold text-green-400">&lt;500ms</div>
            <div className="text-xs text-gray-400 mt-1">Response Generation</div>
            <div className="text-xs text-green-300 mt-1">SLA: 99.5%</div>
          </div>
          <div className="bg-blue-900/20 border border-blue-500/30 rounded p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">&lt;300ms</div>
            <div className="text-xs text-gray-400 mt-1">Translation Latency</div>
            <div className="text-xs text-blue-300 mt-1">SLA: 99.9%</div>
          </div>
          <div className="bg-purple-900/20 border border-purple-500/30 rounded p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">99.99%</div>
            <div className="text-xs text-gray-400 mt-1">Availability</div>
            <div className="text-xs text-purple-300 mt-1">4.32 min/year downtime</div>
          </div>
          <div className="bg-orange-900/20 border border-orange-500/30 rounded p-4 text-center">
            <div className="text-2xl font-bold text-orange-400">1M+</div>
            <div className="text-xs text-gray-400 mt-1">Daily Tickets</div>
            <div className="text-xs text-orange-300 mt-1">Auto-scaling enabled</div>
          </div>
        </div>
      </Card>
    </div>
  );
};