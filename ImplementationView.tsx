import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Code, Database, Zap, Globe } from 'lucide-react';

export const ImplementationView: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState('nlp-pipeline');

  const codeExamples = [
    {
      id: 'nlp-pipeline',
      title: 'NLP Analysis Pipeline',
      icon: <Code className="h-5 w-5" />,
      description: 'Intent classification, sentiment analysis, and urgency detection',
      code: `from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch
from typing import Dict, List
import asyncio

class NLPAnalyzer:
    def __init__(self):
        # Load pre-trained models
        self.intent_model = AutoModelForSequenceClassification.from_pretrained(
            "customer-support/intent-classifier"
        )
        self.sentiment_model = AutoModelForSequenceClassification.from_pretrained(
            "customer-support/sentiment-analyzer"
        )
        self.urgency_model = AutoModelForSequenceClassification.from_pretrained(
            "customer-support/urgency-detector"
        )
        self.tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")
    
    async def analyze_complaint(self, text: str) -> Dict:
        """Analyze customer complaint for intent, sentiment, and urgency."""
        
        # Tokenize input
        inputs = self.tokenizer(
            text, 
            return_tensors="pt", 
            max_length=512, 
            truncation=True, 
            padding=True
        )
        
        # Parallel inference for all three models
        tasks = [
            self._predict_intent(inputs),
            self._predict_sentiment(inputs),
            self._predict_urgency(inputs)
        ]
        
        intent_result, sentiment_result, urgency_result = await asyncio.gather(*tasks)
        
        return {
            "intent": intent_result,
            "sentiment": sentiment_result, 
            "urgency": urgency_result,
            "processing_time_ms": 45  # Average processing time
        }
    
    async def _predict_intent(self, inputs) -> Dict:
        with torch.no_grad():
            outputs = self.intent_model(**inputs)
            probabilities = torch.nn.functional.softmax(outputs.logits, dim=-1)
            predicted_class = torch.argmax(probabilities, dim=-1)
            
        intent_labels = [
            "product_issue", "billing_inquiry", "shipping_problem",
            "account_access", "feature_request", "cancellation"
        ]
        
        return {
            "label": intent_labels[predicted_class.item()],
            "confidence": probabilities.max().item(),
            "all_scores": dict(zip(intent_labels, probabilities[0].tolist()))
        }`
    },
    {
      id: 'llm-generation',
      title: 'LLM Response Generation',
      icon: <Zap className="h-5 w-5" />,
      description: 'Context-aware response generation with tone control',
      code: `import openai
from typing import Dict, List, Optional
import json

class ResponseGenerator:
    def __init__(self):
        self.openai_client = openai.AsyncOpenAI()
        self.tone_prompts = {
            "empathetic": "Respond with warmth and understanding, acknowledging the customer's feelings.",
            "formal": "Use professional, courteous language appropriate for business communication.",
            "apologetic": "Express sincere apology and take responsibility for the issue.",
            "solution_focused": "Focus on immediate solutions and next steps to resolve the problem.",
            "casual": "Use friendly, approachable language while maintaining professionalism."
        }
    
    async def generate_response(
        self, 
        complaint: str, 
        analysis: Dict, 
        customer_context: Dict,
        tone: str = "empathetic"
    ) -> Dict:
        """Generate contextually appropriate response with specified tone."""
        
        # Build context-aware prompt
        prompt = self._build_prompt(complaint, analysis, customer_context, tone)
        
        try:
            response = await self.openai_client.chat.completions.create(
                model="gpt-4-turbo",
                messages=[
                    {"role": "system", "content": self._get_system_prompt()},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=300,
                temperature=0.7,
                top_p=0.9
            )
            
            generated_response = response.choices[0].message.content
            
            # Quality assessment
            quality_score = await self._assess_quality(generated_response, analysis)
            
            return {
                "response": generated_response,
                "tone": tone,
                "quality_score": quality_score,
                "word_count": len(generated_response.split()),
                "estimated_reading_time": len(generated_response.split()) / 200 * 60,  # seconds
                "alternatives": await self._generate_alternatives(complaint, analysis, customer_context)
            }
            
        except Exception as e:
            return {"error": f"Response generation failed: {str(e)}"}
    
    def _build_prompt(self, complaint: str, analysis: Dict, context: Dict, tone: str) -> str:
        return f\"\"\"
Customer Complaint: {complaint}

Analysis Results:
- Intent: {analysis['intent']['label']} (confidence: {analysis['intent']['confidence']:.2f})
- Sentiment: {analysis['sentiment']['label']} (confidence: {analysis['sentiment']['confidence']:.2f})
- Urgency: {analysis['urgency']['label']} (confidence: {analysis['urgency']['confidence']:.2f})

Customer Context:
- Tier: {context.get('customer_tier', 'Standard')}
- Previous Issues: {context.get('previous_issues', 0)}
- Language: {context.get('preferred_language', 'en')}

Tone Instructions: {self.tone_prompts[tone]}

Generate a helpful, accurate response that addresses the customer's concern while maintaining our brand voice.
\"\"\"
    
    def _get_system_prompt(self) -> str:
        return \"\"\"You are a customer support AI assistant. Your responses should be:
1. Helpful and solution-oriented
2. Empathetic and understanding
3. Clear and concise
4. Brand-appropriate and professional
5. Actionable with specific next steps

Always prioritize customer satisfaction while following company policies.\"\"\"
    
    async def _assess_quality(self, response: str, analysis: Dict) -> float:
        """Assess response quality based on multiple criteria."""
        # Simplified quality scoring logic
        base_score = 0.8
        
        # Adjust based on response length (not too short, not too long)
        word_count = len(response.split())
        if 50 <= word_count <= 150:
            base_score += 0.1
        
        # Check for solution-oriented language
        solution_keywords = ["will", "can", "help", "resolve", "solution", "next step"]
        if any(keyword in response.lower() for keyword in solution_keywords):
            base_score += 0.05
        
        return min(base_score, 1.0)`
    },
    {
      id: 'translation-service',
      title: 'Translation & Cultural Adaptation',
      icon: <Globe className="h-5 w-5" />,
      description: 'Multi-provider translation with cultural context preservation',
      code: `import asyncio
from typing import Dict, List, Optional
import aiohttp
from dataclasses import dataclass

@dataclass
class CulturalContext:
    formality_level: str  # 'low', 'medium', 'high', 'very_high'
    directness: str       # 'low', 'medium', 'high'
    use_honorifics: bool
    regional_variations: Dict[str, str]

class TranslationService:
    def __init__(self):
        self.providers = {
            "google": self._google_translate,
            "deepl": self._deepl_translate,
            "azure": self._azure_translate
        }
        
        self.cultural_contexts = {
            "ja": CulturalContext("very_high", "low", True, {}),
            "de": CulturalContext("medium", "high", False, {}),
            "es": CulturalContext("medium", "medium", False, {"mx": "formal", "ar": "casual"}),
            "fr": CulturalContext("high", "medium", False, {"fr": "formal", "ca": "casual"}),
            "zh": CulturalContext("high", "low", True, {"cn": "formal", "tw": "traditional"})
        }
    
    async def translate_response(
        self, 
        text: str, 
        target_language: str,
        tone: str = "empathetic",
        customer_region: Optional[str] = None
    ) -> Dict:
        """Translate response with cultural adaptation."""
        
        # Get cultural context
        cultural_context = self.cultural_contexts.get(
            target_language, 
            CulturalContext("medium", "medium", False, {})
        )
        
        # Adapt text for cultural context before translation
        adapted_text = await self._culturally_adapt_text(text, cultural_context, tone)
        
        # Multi-provider translation with fallback
        translation_tasks = [
            self._translate_with_provider(adapted_text, target_language, provider)
            for provider in ["google", "deepl", "azure"]
        ]
        
        translations = await asyncio.gather(*translation_tasks, return_exceptions=True)
        
        # Select best translation based on quality scores
        best_translation = await self._select_best_translation(
            translations, target_language, cultural_context
        )
        
        # Back-translation quality check
        back_translation = await self._back_translate(
            best_translation["text"], target_language
        )
        
        quality_score = await self._calculate_quality_score(
            text, back_translation, best_translation
        )
        
        return {
            "original_text": text,
            "translated_text": best_translation["text"],
            "target_language": target_language,
            "cultural_adaptations": self._get_adaptation_notes(cultural_context),
            "quality_score": quality_score,
            "back_translation_similarity": await self._similarity_score(text, back_translation),
            "provider_used": best_translation["provider"],
            "alternatives": [t for t in translations if not isinstance(t, Exception)]
        }
    
    async def _culturally_adapt_text(
        self, 
        text: str, 
        context: CulturalContext, 
        tone: str
    ) -> str:
        """Adapt text based on cultural context before translation."""
        
        adapted_text = text
        
        # Adjust formality level
        if context.formality_level == "very_high":
            # Add more formal language markers
            adapted_text = adapted_text.replace("Hi", "Dear Customer")
            adapted_text = adapted_text.replace("Thanks", "Thank you very much")
        
        # Adjust directness
        if context.directness == "low":
            # Add softening language
            adapted_text = adapted_text.replace("You need to", "Perhaps you could consider")
            adapted_text = adapted_text.replace("Do this", "It might be helpful to")
        
        return adapted_text
    
    async def _translate_with_provider(
        self, 
        text: str, 
        target_lang: str, 
        provider: str
    ) -> Dict:
        """Translate text using specified provider."""
        try:
            translation = await self.providers[provider](text, target_lang)
            return {
                "text": translation,
                "provider": provider,
                "success": True
            }
        except Exception as e:
            return {
                "error": str(e),
                "provider": provider,
                "success": False
            }
    
    async def _google_translate(self, text: str, target_lang: str) -> str:
        # Google Translate API implementation
        async with aiohttp.ClientSession() as session:
            url = "https://translation.googleapis.com/language/translate/v2"
            payload = {
                "q": text,
                "target": target_lang,
                "format": "text",
                "key": "your-api-key"
            }
            async with session.post(url, json=payload) as response:
                result = await response.json()
                return result["data"]["translations"][0]["translatedText"]`
    },
    {
      id: 'quality-control',
      title: 'Quality Control System',
      icon: <Database className="h-5 w-5" />,
      description: 'Response validation, brand consistency, and escalation detection',
      code: `from typing import Dict, List, Optional
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import asyncio

class QualityController:
    def __init__(self):
        self.brand_voice_vectors = self._load_brand_voice_vectors()
        self.escalation_keywords = [
            "lawyer", "legal action", "sue", "court", "complaint department",
            "manager", "supervisor", "unacceptable", "worst service"
        ]
        self.quality_thresholds = {
            "accuracy": 0.85,
            "brand_consistency": 0.80,
            "cultural_sensitivity": 0.90,
            "customer_satisfaction_prediction": 0.75
        }
    
    async def evaluate_response(
        self, 
        original_complaint: str,
        generated_response: str,
        analysis_results: Dict,
        translation_results: Optional[Dict] = None
    ) -> Dict:
        """Comprehensive quality evaluation of generated response."""
        
        # Parallel quality assessments
        quality_tasks = [
            self._assess_accuracy(original_complaint, generated_response, analysis_results),
            self._assess_brand_consistency(generated_response),
            self._assess_cultural_sensitivity(generated_response, translation_results),
            self._predict_customer_satisfaction(generated_response, analysis_results),
            self._detect_escalation_risk(original_complaint, generated_response)
        ]
        
        results = await asyncio.gather(*quality_tasks)
        
        accuracy_score = results[0]
        brand_score = results[1]
        cultural_score = results[2]
        satisfaction_prediction = results[3]
        escalation_risk = results[4]
        
        # Calculate overall quality score
        overall_score = np.mean([
            accuracy_score, brand_score, cultural_score, satisfaction_prediction
        ])
        
        # Determine if response passes quality gates
        quality_gates = {
            "accuracy_passed": accuracy_score >= self.quality_thresholds["accuracy"],
            "brand_consistency_passed": brand_score >= self.quality_thresholds["brand_consistency"],
            "cultural_sensitivity_passed": cultural_score >= self.quality_thresholds["cultural_sensitivity"],
            "satisfaction_prediction_passed": satisfaction_prediction >= self.quality_thresholds["customer_satisfaction_prediction"]
        }
        
        all_gates_passed = all(quality_gates.values())
        
        return {
            "overall_quality_score": overall_score,
            "quality_breakdown": {
                "accuracy": accuracy_score,
                "brand_consistency": brand_score,
                "cultural_sensitivity": cultural_score,
                "satisfaction_prediction": satisfaction_prediction
            },
            "quality_gates": quality_gates,
            "passes_quality_control": all_gates_passed,
            "escalation_risk": escalation_risk,
            "recommendations": self._generate_improvement_recommendations(
                quality_gates, escalation_risk
            ),
            "approval_status": "approved" if all_gates_passed else "requires_review"
        }
    
    async def _assess_accuracy(
        self, 
        complaint: str, 
        response: str, 
        analysis: Dict
    ) -> float:
        """Assess how well the response addresses the complaint."""
        
        # Extract key topics from complaint
        complaint_topics = await self._extract_topics(complaint)
        response_topics = await self._extract_topics(response)
        
        # Calculate topic coverage
        covered_topics = set(complaint_topics) & set(response_topics)
        coverage_score = len(covered_topics) / max(len(complaint_topics), 1)
        
        # Check if response addresses the identified intent
        intent_addressed = self._check_intent_addressed(response, analysis["intent"]["label"])
        
        # Combine scores
        accuracy_score = (coverage_score * 0.7) + (intent_addressed * 0.3)
        
        return min(accuracy_score, 1.0)
    
    async def _assess_brand_consistency(self, response: str) -> float:
        """Assess brand voice consistency using pre-trained vectors."""
        
        # Vectorize the response
        response_vector = self._vectorize_text(response)
        
        # Calculate similarity with brand voice examples
        similarities = []
        for brand_vector in self.brand_voice_vectors:
            similarity = cosine_similarity([response_vector], [brand_vector])[0][0]
            similarities.append(similarity)
        
        # Return average similarity
        return np.mean(similarities)
    
    async def _assess_cultural_sensitivity(
        self, 
        response: str, 
        translation_results: Optional[Dict]
    ) -> float:
        """Assess cultural sensitivity of response and translations."""
        
        base_score = 0.85  # Base cultural sensitivity score
        
        # Check for potentially insensitive language
        sensitive_terms = ["always", "never", "you should", "you must"]
        penalty = sum(0.05 for term in sensitive_terms if term in response.lower())
        
        # Bonus for inclusive language
        inclusive_terms = ["understand", "appreciate", "consider", "perhaps"]
        bonus = min(0.1, sum(0.025 for term in inclusive_terms if term in response.lower()))
        
        # Additional checks for translations
        translation_bonus = 0
        if translation_results:
            # Check if cultural adaptations were applied
            if translation_results.get("cultural_adaptations"):
                translation_bonus = 0.05
        
        final_score = base_score - penalty + bonus + translation_bonus
        return min(max(final_score, 0), 1.0)
    
    async def _predict_customer_satisfaction(
        self, 
        response: str, 
        analysis: Dict
    ) -> float:
        """Predict customer satisfaction based on response characteristics."""
        
        # Sentiment analysis of the response
        response_sentiment = await self._analyze_response_sentiment(response)
        
        # Length appropriateness (not too short, not too long)
        word_count = len(response.split())
        length_score = 1.0 if 30 <= word_count <= 200 else 0.8
        
        # Solution-oriented language detection
        solution_keywords = ["will help", "resolve", "solution", "fix", "address"]
        solution_score = min(1.0, sum(0.1 for kw in solution_keywords if kw in response.lower()))
        
        # Personalization score
        personal_terms = ["your", "you", "understand your", "your situation"]
        personalization_score = min(1.0, sum(0.05 for term in personal_terms if term in response.lower()))
        
        # Combine factors
        satisfaction_prediction = np.mean([
            response_sentiment,
            length_score,
            solution_score,
            personalization_score
        ])
        
        return satisfaction_prediction
    
    def _generate_improvement_recommendations(
        self, 
        quality_gates: Dict, 
        escalation_risk: Dict
    ) -> List[str]:
        """Generate specific recommendations for improving response quality."""
        
        recommendations = []
        
        if not quality_gates["accuracy_passed"]:
            recommendations.append("Better address the specific issues mentioned in the complaint")
        
        if not quality_gates["brand_consistency_passed"]:
            recommendations.append("Align response tone and language with brand voice guidelines")
        
        if not quality_gates["cultural_sensitivity_passed"]:
            recommendations.append("Use more inclusive and culturally sensitive language")
        
        if not quality_gates["satisfaction_prediction_passed"]:
            recommendations.append("Include more specific solutions and next steps")
        
        if escalation_risk["high_risk"]:
            recommendations.append("Consider human agent handoff due to escalation risk")
        
        return recommendations`
    }
  ];

  const apiEndpoints = [
    {
      method: 'POST',
      endpoint: '/api/v1/analyze-complaint',
      description: 'Analyze customer complaint for intent, sentiment, and urgency',
      sampleRequest: {
        ticket_id: 'TK-2025-001234',
        content: 'My order arrived damaged and I need a replacement',
        customer_id: 'CUST_789123',
        channel: 'email',
        metadata: { priority: 'normal', category: 'product_issue' }
      },
      sampleResponse: {
        analysis: {
          intent: { label: 'product_replacement', confidence: 0.94 },
          sentiment: { label: 'negative', confidence: 0.87 },
          urgency: { label: 'medium', confidence: 0.89 }
        },
        processing_time_ms: 45
      }
    },
    {
      method: 'POST', 
      endpoint: '/api/v1/generate-response',
      description: 'Generate contextually appropriate response with tone control',
      sampleRequest: {
        complaint: 'My order arrived damaged',
        analysis: { intent: 'product_replacement', sentiment: 'negative' },
        tone: 'empathetic',
        customer_context: { tier: 'premium', language: 'en' }
      },
      sampleResponse: {
        response: 'I sincerely apologize for the damaged order...',
        quality_score: 0.91,
        alternatives: [
          { tone: 'formal', text: 'We apologize for the inconvenience...' }
        ]
      }
    }
  ];

  return (
    <div className="space-y-8">
      {/* Implementation Overview */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">Technical Implementation</h2>
        <p className="text-gray-400 max-w-3xl mx-auto">
          Production-ready code examples, API specifications, and implementation patterns
          for the multi-language customer support system.
        </p>
      </div>

      {/* Code Examples Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {codeExamples.map((example) => (
          <button
            key={example.id}
            onClick={() => setSelectedExample(example.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              selectedExample === example.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {example.icon}
            <span>{example.title}</span>
          </button>
        ))}
      </div>

      {/* Selected Code Example */}
      <Card className="p-6">
        {(() => {
          const example = codeExamples.find(e => e.id === selectedExample);
          return (
            <>
              <div className="flex items-center space-x-3 mb-4">
                {example?.icon}
                <h3 className="text-xl font-semibold text-white">{example?.title}</h3>
              </div>
              <p className="text-gray-400 mb-6">{example?.description}</p>
              <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-sm">
                <code className="text-green-400">{example?.code}</code>
              </pre>
            </>
          );
        })()}
      </Card>

      {/* API Endpoints */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-white mb-6">REST API Specifications</h3>
        <div className="space-y-6">
          {apiEndpoints.map((endpoint, index) => (
            <div key={index} className="border border-gray-700 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  endpoint.method === 'POST' ? 'bg-green-900/30 text-green-400' : 'bg-blue-900/30 text-blue-400'
                }`}>
                  {endpoint.method}
                </span>
                <code className="text-gray-300 bg-gray-800 px-2 py-1 rounded">{endpoint.endpoint}</code>
              </div>
              <p className="text-gray-400 text-sm mb-4">{endpoint.description}</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Sample Request:</h4>
                  <pre className="bg-gray-900/50 rounded p-3 text-xs overflow-auto">
                    <code className="text-yellow-400">{JSON.stringify(endpoint.sampleRequest, null, 2)}</code>
                  </pre>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Sample Response:</h4>
                  <pre className="bg-gray-900/50 rounded p-3 text-xs overflow-auto">
                    <code className="text-blue-400">{JSON.stringify(endpoint.sampleResponse, null, 2)}</code>
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* JSON Schema */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Complete Response Schema</h3>
        <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-sm">
          <code className="text-cyan-400">{`{
  "ticket_id": "TK-2025-001234",
  "processing_timestamp": "2025-01-27T10:30:00Z",
  "analysis": {
    "intent": {
      "label": "product_replacement",
      "confidence": 0.94,
      "alternatives": [
        {"label": "product_issue", "confidence": 0.23},
        {"label": "refund_request", "confidence": 0.18}
      ]
    },
    "sentiment": {
      "label": "negative", 
      "confidence": 0.87,
      "polarity": -0.6,
      "subjectivity": 0.8
    },
    "urgency": {
      "label": "medium",
      "confidence": 0.89,
      "factors": ["complaint_language", "previous_interactions"]
    },
    "entities": [
      {"type": "product", "value": "order", "confidence": 0.92, "span": [3, 8]},
      {"type": "issue", "value": "damaged", "confidence": 0.88, "span": [17, 24]}
    ],
    "processing_time_ms": 45
  },
  "response": {
    "primary": {
      "text": "I sincerely apologize for the damaged order you received...",
      "tone": "empathetic",
      "word_count": 67,
      "reading_time_seconds": 20,
      "confidence": 0.91
    },
    "alternatives": [
      {
        "text": "We apologize for the inconvenience caused...",
        "tone": "formal",
        "confidence": 0.85
      },
      {
        "text": "Let me arrange a replacement for you right away...",
        "tone": "solution_focused", 
        "confidence": 0.88
      }
    ]
  },
  "translations": {
    "es": {
      "text": "Lamento sinceramente el pedido dañado que recibiste...",
      "quality_score": 0.94,
      "cultural_adaptations": {"formality": "medium", "directness": "medium"},
      "back_translation_similarity": 0.89
    },
    "ja": {
      "text": "損傷したご注文を受け取られたことを心よりお詫び申し上げます...",
      "quality_score": 0.88,
      "cultural_adaptations": {"formality": "very_high", "honorifics": true},
      "back_translation_similarity": 0.85
    }
  },
  "quality_control": {
    "overall_score": 0.91,
    "breakdown": {
      "accuracy": 0.94,
      "brand_consistency": 0.89, 
      "cultural_sensitivity": 0.92,
      "satisfaction_prediction": 0.85
    },
    "passes_quality_gates": true,
    "escalation_risk": {
      "level": "low",
      "confidence": 0.92,
      "factors": []
    },
    "recommendations": []
  },
  "metadata": {
    "model_versions": {
      "intent_classifier": "v2.3.1",
      "sentiment_analyzer": "v1.8.2", 
      "response_generator": "gpt-4-turbo",
      "translator": "google-translate-v3"
    },
    "processing_region": "us-east-1",
    "cache_hit": false,
    "total_processing_time_ms": 487
  }
}`}</code>
        </pre>
      </Card>
    </div>
  );
};