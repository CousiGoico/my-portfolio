---
title: "Uso responsable de la inteligencia artificial con Seguridad del contenido de Azure AI"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Azure"
  - "Seguridad"
description: "Qué es la seguridad de contenidos La seguridad del contenido de Azure AI es un conjunto de características avanzadas de moderación de contenido que se pueden incorporar a sus aplicaciones y servicios. La Seguridad del contenido de Azure AI está disponible como un recurso en Azure Portal. Confiar en el contenido generado por el usuario El contenido generado por el usuario original se considera independiente y confiable, y se usa junto con la publicidad y el marketing. El contenido dañino tiene muchos efectos negativos. Daña las marcas de confianza, desaconseja a los usuarios de participar en foros en línea y puede tener un impacto devastador en las personas."
---
## What is Azure AI Content Safety

Azure AI Content Safety is a set of advanced content moderation features that can be integrated into your applications and services. Azure AI Content Safety is available as a resource in the Azure Portal.

### Trusting User-Generated Content

User-generated content is considered independent and reliable, and is used alongside advertising and marketing. Harmful content has many negative effects. It damages brand trust, discourages users from participating in online forums, and can have a devastating impact on individuals.

Azure AI Content Safety is designed to be used in applications and services to protect against harmful user-generated and AI-generated content.

### Azure AI Foundry Content Safety

Azure AI Content Safety is available as part of [Azure AI Foundry](https://ai.azure.com/explore/contentsafety), a unified platform that allows you to explore many different Azure AI services, including Content Safety.

## How Does Azure AI Content Safety Work?

Azure AI Content Safety works with text, images, and AI-generated content.

The content safety vision features are enhanced by Microsoft's Florence base model, which has been trained on billions of image-text pairs. Text analysis uses natural language processing techniques, providing a better understanding of nuances and context. Azure AI Content Safety is multilingual and can detect harmful content in short and long formats. It is currently available in English, German, Spanish, French, Portuguese, Italian, and Chinese.

Azure AI Content Safety classifies content into four categories:

- Hate
- Sexual
- Self-harm
- Violence

A severity level is used for each category to determine whether the content should be blocked, sent to a moderator, or automatically approved.

### Text Content Protection

- **Moderated Text** examines text in four categories: violence, hate speech, sexual content, and self-harm. It returns a severity level from 0 to 6 for each category. This level helps prioritize what needs immediate attention from people and urgency. It can also create a blocked list to search for specific terms relevant to your situation.
- **Alert Shields** is a unified [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) for identifying and blocking input injection attacks on LLMs. It includes both user input and documents. These attacks are alerts to [LLMs](../otro/conceptos-tecnicos.md#llm-large-language-model) that attempt to bypass the model's built-in security features. User requests are tested to ensure the input to [LLMs](../otro/conceptos-tecnicos.md#llm-large-language-model) is safe. Documents are tested to ensure they do not contain unsafe instructions embedded in the text.
- **Protected Material Detection** checks AI-generated text for protected content, such as recipes, protected song lyrics, or other original material.
- **Grounding Detection** protects against inaccurate responses in AI-generated text by LLMs. Public [LLMs](../otro/conceptos-tecnicos.md#llm-large-language-model) use data available at the time they were trained. However, data can be introduced after the model's initial training or compiled from private data. A grounded response is one where the model's output is based on the source information. A non-grounded response is one where the model's output differs from the source information. Grounding detection includes a reasoning option in the [API](../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) response. This adds a reasoning field that explains any non-grounded detection. However, reasoning increases processing time and costs.

### Image Content Protection

- **Image Moderation** looks for inappropriate content in four categories: violence, self-harm, sex, and hate. It returns a severity level: safe, low, or high. Then, set a threshold level of low, medium, or high. The combination of severity level and threshold determines whether the image is allowed or blocked for each category.
- **Bidirectional Content Moderation** examines both images and text, including text extracted from an image using optical character recognition (OCR). The content is analyzed in four categories: violence, hate speech, sexual content, and self-harm.

### Customized Security Solutions

- **Custom Categories** allows you to create your own categories by providing positive and negative examples and training the model. Then, the content can be examined according to your own category definitions.
- **Security System Message** helps you write effective messages to guide the behavior of an artificial intelligence system.

### Limitations

Azure AI Content Safety uses artificial intelligence algorithms, so it may not always detect inappropriate language. And, on occasion, it might block acceptable language because it is based on algorithms and machine learning to detect problematic language.

Azure AI Content Safety should be tested and evaluated on real data before deployment. And once deployed, it should continue to be monitored to accurately assess its performance.

### Accuracy Evaluation

When evaluating the accuracy of Azure AI Content Safety for your situation, compare its performance with four criteria:

- True positive: Correct identification of harmful content.
- False positive: Incorrect identification of harmful content.
- True negative: Correct identification of harmless content.
- False negative: Failure to identify harmful content.

Azure AI Content Safety performs better when supporting human moderators who can resolve cases of incorrect identification. When people add content to a site, they do not expect posts to be removed without cause. Communicating with users about why content is removed or marked as inappropriate helps everyone understand what is allowed and what is not.

## When to Use Azure AI Content Safety

Azure AI Content Safety is an artificial intelligence service designed to provide a more comprehensive approach to content moderation. Azure AI Content Safety helps organizations prioritize the work of human moderators in an increasing number of situations:

### Education

The number of learning platforms and online educational websites is growing rapidly, and more information is being added. Educators must ensure that students are not exposed to inappropriate content or introducing harmful requests into [LLMs](../otro/conceptos-tecnicos.md#llm-large-language-model).

### Social Media

Social media platforms are dynamic and fast-paced, requiring real-time moderation. User-generated content moderation includes posts, comments, and images. Azure AI Content Safety helps moderate nuanced and multilingual content to identify harmful material.

### Brands

Offensive material can damage a brand and prevent customers from contributing. They want to be sure that inappropriate material can be identified and removed quickly. Brands are also adding [generative AI](../otro/conceptos-tecnicos.md#ia-generativa) services to help people communicate with them and therefore need to protect themselves from bad actors attempting to exploit large language models ([LLMs](../otro/conceptos-tecnicos.md#llm-large-language-model)).

### E-commerce

User-generated content includes product reviews and comments from other people. This material is a powerful marketing tool, but when inappropriate content is posted, it damages consumer trust. Additionally, regulatory and compliance issues are becoming increasingly important. Azure AI Content Safety helps filter product listings to find fake reviews and other unwanted content.

### Gaming

Games are a difficult area to moderate due to their highly visual and often violent graphics. Games have strong communities where people enthusiastically share their progress and experiences. Human moderator compatibility for maintaining safety in games includes the supervision of avatars, user names, images, and text-based materials. Azure AI Content Safety has advanced AI vision tools to help moderated game platforms detect inappropriate behavior.

### Generative AI Services

Organizations are increasingly using [generative AI](../otro/conceptos-tecnicos.md#ia-generativa) services to make internal data more accessible. To maintain the integrity and security of internal data, user instructions and AI-generated outputs must be checked to prevent the misuse of these systems.

### News

News websites must moderate user comments to prevent the spread of misinformation. Azure AI Content Safety can identify language that includes hate speech and other harmful content.

### Other Situations

There are many other situations in which content must be moderated. Azure AI Content Safety can be customized to identify problematic language for specific cases.