---
title: "Prepare to develop AI solutions on Azure"
date: "2025-10-12T07:30:17+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "ai"
tags:
  - "AI"
  - "Azure"
description: "Definir la inteligencia artificial La inteligencia artificial es como un software que presenta una o varias funcionalidades “humanas”. Capacidad Descripción Percepción visual Capacidad de usar funcionalidades de Computer Vision para aceptar, interpretar y procesar la entrada de imágenes, secuencias de vídeo y cámaras en directo. Análisis de texto y conversación Capacidad de usar el procesamiento de lenguaje natural (NLP) no solo para “leer”, sino también para generar respuestas realistas y extraer el significado semántico del texto. Voz Capacidad de reconocer la voz como entrada y sintetizar la salida hablada. La combinación de funcionalidades de voz junto con la capacidad de aplicar análisis de NLP de texto permite una forma de interacción de proceso humano que se conoce como IA conversacional, en la que los usuarios pueden interactuar con agentes de inteligencia artificial (normalmente denominados bots) de la misma manera que harían con otra persona. Toma de decisiones Capacidad de usar la experiencia pasada y las correlaciones aprendidas para evaluar situaciones y tomar las medidas adecuadas. Por ejemplo, el reconocimiento de anomalías en las lecturas del sensor y la adopción de medidas automatizadas para evitar errores o daños en el sistema. Comprender los términos relacionados con la inteligencia artificial Ciencia de datos Es un campo insertivo que se centra en el procesamiento y el análisis de datos; aplicar técnicas estadísticas para descubrir y visualizar relaciones y patrones en los datos, y definir modelos experimentales que ayudan a explorar esos patrones."
---
## Define Artificial Intelligence

Artificial intelligence is software that presents one or more "human-like" functionalities.

| Capability | Description |
| --- | --- |
| Visual Perception | The ability to use computer vision functionalities to accept, interpret, and process input from images, video sequences, and live cameras. |
| Text and Conversation Analysis | The ability to use natural language processing (NLP) not only to "read," but also to generate realistic responses and extract semantic meaning from text. |
| Voice | The ability to recognize voice as input and synthesize spoken output. The combination of voice functionalities with the ability to apply NLP text analysis enables a form of human-like interaction known as conversational AI, in which users can interact with artificial intelligence agents (typically called bots) in the same way they would with another person. |
| Decision Making | The ability to use past experience and learned correlations to evaluate situations and take appropriate actions. For example, the recognition of anomalies in sensor readings and the adoption of automated measures to prevent errors or damage to the system. |

## Understand Terms Related to Artificial Intelligence

### Data Science

It is an interdisciplinary field that focuses on processing and analyzing data; applying statistical techniques to discover and visualize relationships and patterns in data, and defining experimental models that help explore those patterns.

### Machine Learning

Data scientists often work with machine learning models. Machine learning deals with the training and validation of predictive models. Typically, a data scientist prepares the data and then uses it to train a model based on an algorithm that leverages the relationships between the data's features to predict values for unknown labels.

### Artificial Intelligence

Artificial intelligence (AI) describes software that emulates one or more aspects of human intelligence. Machine learning is a prominent approach used to create artificial intelligence software. Knowledge of data science can support an understanding of artificial intelligence.

## Understand Considerations for AI Engineers

Software engineers can apply their knowledge of programming, testing, working with source control systems, and application packaging for implementation, without needing to become data scientists or machine learning experts.

### Model Training and Inference

Many artificial intelligence systems are based on predictive models that must be trained with example data. The training process analyzes the data and determines the relationships between the data's features (the values that are generally present in new observations) and the label (the value for which the model is trained to predict).

Once the model is trained, it can take new data that includes known feature values and make the model predict the most likely label. The use of the model to make predictions is known as [inference](../otro/conceptos-tecnicos.md#inferencia).

### Probability Scores and Confidence

A well-trained [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) model can be accurate, but no predictive model is infallible. Predictions made by [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) models are based on probability, and although software engineers do not require a deep mathematical understanding of probability theory, it is important to understand that predictions reflect statistical probability, not absolute truth. In most cases, predictions have an associated confidence score that reflects the probability of the prediction being realized. Software developers must use confidence score values to evaluate predictions and apply appropriate thresholds to optimize application reliability and mitigate the risk of predictions based on marginal probabilities.

### Ethical and Responsible AI

It is important to consider the impact of your software on users and society in general, including ethical considerations regarding its use. When the application is embedded with artificial intelligence, these considerations are especially important due to the nature of how artificial intelligence systems operate and how they inform decisions; they are often based on probabilistic models, which in turn depend on the data they were trained on.

The possibility of harm to individuals or groups through incorrect predictions or improper use of artificial intelligence functionalities is a significant issue, and software engineers who build AI-enabled solutions must apply appropriate considerations to mitigate risks and ensure fairness, reliability, and adequate protection against harm or discrimination.

## Understand Considerations for Responsible AI

### Fairness

AI systems should treat all people fairly. Fairness in machine learning systems is a very active area of ongoing research, and there are some software solutions to evaluate, quantify, and mitigate bias in [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) models. Consider fairness from the beginning of the application development process, carefully reviewing the training data to ensure it is representative of all people potentially affected and evaluating the predictive performance of subpopulations of users throughout the development lifecycle.

### Reliability and Safety

AI systems must function reliably and safely. The development of software applications based on AI must undergo rigorous testing and deployment management processes to ensure they function as expected before release. Software engineers must consider the probabilistic nature of [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) models and apply appropriate thresholds when evaluating the confidence scores of predictions.

### Privacy and Security

AI systems must be secure and respect privacy. [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) models on which AI systems are based depend on large volumes of data, which may contain personal data that must remain private. Even after training the models and deploying the system, they continue to use new data to make predictions or take actions related to privacy or security concerns, so necessary safeguards must be applied to protect data and customer content.

### Inclusivity

AI systems must empower everyone and involve people. Artificial intelligence should provide benefits to all sectors of society, regardless of physical ability, gender, sexual orientation, ethnic origin, or other factors.

### Transparency

AI systems must be understandable. Users must be fully aware of the system's purpose, its functioning, and the limitations that can be expected.

When an AI application is based on personal data, such as a facial recognition system that takes images of people to recognize them, it must clearly inform the user how their data is used and stored, and who has access to it.

### Accountability

People should be responsible for AI systems. Although many AI systems appear to function autonomously, ultimately, it is the responsibility of the developers who trained and validated the models they use, and who defined the logic that bases decisions on model predictions to ensure the system as a whole meets accountability requirements. To help achieve this goal, designers and developers of AI-based solutions must work within a governance framework and organizational principles that ensure the solution meets clearly defined ethical and legal standards.

## Understand the Features of Azure Machine Learning

Microsoft Azure provides the Azure [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) service: a cloud-based platform for running large-scale experiments to train predictive models from data and publish trained models as services.

Azure [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) provides the following features and functionalities:

| Feature | Functionality |
| --- | --- |
| Automated ML | This feature allows non-experts to quickly create an effective [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) model from data. |
| Azure [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) Designer | A graphical interface that enables no-code development of machine learning solutions. |
| Data and Process Management | Cloud-based data storage and process resources that data scientists can use to run data experiment code at scale. |
| Pipelines | Data scientists, software engineers, and IT operations professionals can define pipelines to organize training, deployment, and model management tasks. |

Data scientists can use Azure [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) throughout the machine learning lifecycle for:

- Ingesting and preparing data.
- Running experiments to explore data and train predictive models.
- Deploying and managing trained models as web services.

Software engineers can interact with Azure [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) in the following ways:

- Using the Azure [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) Designer or Automated ML to train [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) models and deploy them as services that can be integrated into AI-enabled applications.
- Collaborating with data scientists to deploy models based on common frameworks such as Scikit-Learn, PyTorch, and TensorFlow as web services and consume them in applications.
- Using the Azure [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) SDK or command-line interface ([CLI](../otro/conceptos-tecnicos.md#cli-interfaz-de-linea-de-comandos)) scripts to orchestrate [DevOps](../otro/conceptos-tecnicos.md#devops) processes that manage version control, deployment, and testing of [Machine Learning](../otro/conceptos-tecnicos.md#machine-learning) models as part of a general application delivery solution.

## Description of Azure AI Services Features

Azure AI Services are cloud-based services that encapsulate artificial intelligence functionalities. A set of individual services that you can use as building blocks to create sophisticated and intelligent applications.

| Natural Language Processing | Knowledge Mining and Document Intelligence | Computer Vision | Decision Assistance | Generative AI |
| --- | --- | --- | --- | --- |
| Text Analysis | AI Search | Image Analysis | Content Security | [Azure OpenAI](../otro/conceptos-tecnicos.md#azure-openai) Service |
| Question Answering | Custom Document Intelligence | Image Classification |  |  |
| Language Compression | Custom Document Intelligence | Object Detection |  |  |
| Translation | Custom Skills | Face Analysis |  |  |
| Named Entity Recognition |  | Optical Character Recognition |  |  |
| Custom Text Classification |  |  |  |  |
| Voice |  | Video Indexer of Azure AI |  |  |
| Speech Translation |  |  |  |  |

## Description of Azure OpenAI Service Features

[Generative AI](../otro/conceptos-tecnicos.md#ia-generativa) is a relatively new and rapidly advancing field of AI that focuses on AI models that generate content. The content generated by these models can be in the form of text, images, code, or more, and in a way that almost seems to interact with a real person in a real conversation. [Generative AI](../otro/conceptos-tecnicos.md#ia-generativa) models depend on large language models ([LLM](../otro/conceptos-tecnicos.md#llm-large-language-model)) based on transformer architecture that evolved from years of progress in machine learning. [Generative AI](../otro/conceptos-tecnicos.md#ia-generativa) models are often queried with natural language instructions and return impressively accurate responses when properly prompted.

[Azure OpenAI](../otro/conceptos-tecnicos.md#azure-openai) Service is an Azure AI service for implementing, using, and fine-tuning models developed by OpenAI. OpenAI, the company that created ChatGPT, is one of the most popular applications that most people have seen, and the models behind ChatGPT are available through the [Azure OpenAI](../otro/conceptos-tecnicos.md#azure-openai) service. You can develop applications that use the powerful generative AI models available in [Azure OpenAI](../otro/conceptos-tecnicos.md#azure-openai) to further leverage this technology.

AI engineers can develop applications that use the powerful generative AI models available in [Azure OpenAI](../otro/conceptos-tecnicos.md#azure-openai) to further leverage this technology. REST and language-specific SDKs are available when developing applications.