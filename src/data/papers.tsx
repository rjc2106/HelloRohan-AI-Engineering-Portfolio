import React from 'react';
import { Brain, ShieldAlert, Network, Cpu, Code2 } from 'lucide-react';

export const RESEARCH_PAPERS = [
  {
    id: 'agentic-workflows-2026',
    title: 'The Architecture of Modern AI Agentic Workflows',
    subtitle: 'Multi-agent orchestration, tool use, and autonomous reasoning loops',
    date: 'Jul 2026',
    icon: <Network className="w-5 h-5 text-cyan-400" />,
    summary: 'An examination of how large language models are evolving from passive text generators to active, autonomous agents capable of interacting with complex toolchains, evaluating their own reasoning, and orchestrating multi-agent systems.',
    content: `The transition from conversational LLMs to autonomous AI agents represents a paradigm shift in generative AI. Instead of generating text in a single zero-shot inference pass, modern agentic workflows implement recursive reasoning loops, tool-use protocols, and environmental feedback mechanisms.

**ReAct (Reasoning and Acting) Framework:**
At the core of single-agent workflows lies the ReAct paradigm. The model generates both a reasoning trace (Thought) and a discrete action (Action). The environment returns an Observation, which the model uses to condition its next thought.
$$ \\text{Trajectory} = \\tau = (x, t_1, a_1, o_1, t_2, a_2, o_2, \\dots, t_N, a_N, o_N) $$
This interleaved generation of reasoning and action drastically reduces hallucinations by grounding the model's logic in real-time execution results rather than static, pre-trained weights.

**Multi-Agent Orchestration:**
When tasks scale beyond the cognitive capacity of a single agent, multi-agent frameworks decompose the objective into specialized roles. The orchestration can be modeled as a directed acyclic graph (DAG) of message passing, or a hierarchical state machine. 
Let $A = \\{A_1, A_2, \\dots, A_k\\}$ be a set of agents. A conversation state $S_t$ evolves through a transition function driven by the active agent $A_i$:
$$ S_{t+1} = \\mathcal{T}(S_t, A_i(\\mathcal{C}(S_t))) $$
Where $\\mathcal{C}(S_t)$ represents the context window construction, summarizing the historical interaction graph to fit within the context limits of $A_i$.

**Tool-Use and Functional Alignment:**
Agents interact with the world via function calling. The LLM is fine-tuned to output JSON structures conforming to a strict JSON Schema $\\mathcal{S}$. The alignment objective during training ensures that given a user prompt and a set of tool descriptions, the model correctly maps the semantic intent to the syntactical requirements of the API endpoint.`,
    tags: ['Agentic AI', 'ReAct', 'Orchestration'],
  },
  {
    id: 'llm-karpathy',
    title: 'Architectural Deconstruction of Modern Large Language Models (LLMs)',
    subtitle: 'A foundational synthesis inspired by Andrej Karpathy’s state-of-the-art overviews',
    date: 'Mar 2026',
    icon: <Brain className="w-5 h-5 text-cyan-400" />,
    summary: 'An exploration into the transformer-based architecture underlying ChatGPT. We analyze the pre-training objective of next-token prediction via self-attention and cross-entropy loss, alongside Reinforcement Learning from Human Feedback (RLHF).',
    content: `Modern Large Language Models (LLMs) operate on a conceptually simple but computationally massive paradigm: next-token prediction. Based on the Transformer architecture introduced by Vaswani et al. (2017), the objective function during pre-training is to minimize the negative log-likelihood of the target tokens.

**Mathematical Formulation:**
The loss function for a sequence of tokens $x_1, x_2, \\dots, x_T$ is defined as:
$$ \\mathcal{L}(\\theta) = - \\sum_{t=1}^T \\log P(x_t \\mid x_{1:t-1}; \\theta) $$

**The Base Model and Pre-Training:**
In the pre-training phase, an LLM acts as an internet document simulator. The training corpus consists of trillions of words spanning Wikipedia, academic papers, Reddit discussions, and code repositories. The primary goal is simply to predict the next word given the preceding context. As Andrej Karpathy highlights, this process forces the network to learn a compressed representation of human knowledge. The sheer scale of parameters—often ranging from 7 billion to over 100 billion—allows the network to encode complex semantic relationships, syntactic rules, and factual data in its weights. The self-attention mechanism within the Transformer architecture is pivotal here. It allows each word to dynamically weigh the importance of all other words in the sequence, theoretically providing infinite context resolution up to the context window limit.

**Supervised Fine-Tuning (SFT):**
Once the base model is trained, it is highly capable but practically unusable as an assistant. It might respond to a prompt by simply continuing the text rather than answering the question. To transform this "stochastic parrot" into a helpful assistant, Supervised Fine-Tuning (SFT) is applied. In SFT, the model is trained on a curated dataset of high-quality conversational interactions (prompt-response pairs) crafted by human experts. The objective shifts from broad next-token prediction across the internet to strictly generating the correct response for a specific query.

**Reinforcement Learning from Human Feedback (RLHF):**
Even with SFT, models can exhibit hallucinations or undesirable behaviors. The alignment phase, primarily using RLHF, is introduced to steer the model towards human preferences. A reward model $R(x, y)$ is trained to score responses based on human rankings of multiple generated outputs. The core policy $\\pi_\\theta$ is then optimized using Proximal Policy Optimization (PPO), which mathematically penalizes deviations from a reference model to prevent catastrophic forgetting.

During the RLHF phase, the optimization objective is defined as:
$$ \\text{maximize}_{\\pi_\\theta} \\mathbb{E}_{(x,y) \\sim D_{\\pi_\\theta}} [R(x, y) - \\beta \\mathbb{KL}(\\pi_\\theta \\parallel \\pi_{\\text{ref}})] $$

This dual-stage pipeline—base model pre-training followed by alignment—is what transforms a raw statistical model into the instructable agents we use today.`,
    tags: ['Transformers', 'RLHF', 'Attention Mechanisms'],
  },
  {
    id: 'anthropic-cybersecurity',
    title: 'Modern Cybersecurity Threat Vectors in Anthropic’s Claude Framework',
    subtitle: 'Analyzing prompt injection, jailbreaks, and adversarial logic perturbations',
    date: 'Dec 2025',
    icon: <ShieldAlert className="w-5 h-5 text-cyan-400" />,
    summary: 'With the release of advanced agentic models like Claude 3, new attack surfaces have emerged. This paper formalizes the mathematics of adversarial prompt perturbations and defense-in-depth strategies.',
    content: `Anthropic’s Claude 3 architecture introduced massive context windows up to 200k tokens. However, this extended context window inadvertently exposed it to sophisticated adversarial attacks, notably many-shot jailbreaking and sleeper agents.

**Adversarial Perturbation Theorem and Prompt Injection:**
Let $f_\\theta(x)$ be the output of the model for an input prompt $x$, and $y_{\\text{malicious}}$ be a targeted malicious output. The attacker seeks a perturbation $\\delta$ such that:
$$ \\arg \\min_\\delta \\mathcal{L}(f_\\theta(x \\oplus \\delta), y_{\\text{malicious}}) \\quad \\text{subject to} \\quad \\|\\delta\\|_p \\le \\epsilon $$
In discrete token space, $\\oplus$ represents sequence concatenation or token substitution, evaluated using discrete gradient estimation. Modern prompt injection no longer relies on simple "ignore all previous instructions" commands. Instead, attackers embed malicious instructions deep within a seemingly benign payload, leveraging the model's vast attention span to trigger a payload execution.

**Many-Shot Jailbreaking:**
Anthropic researchers discovered that large context windows enable "many-shot jailbreaking." By providing a model with a long sequence of simulated harmful interactions (e.g., 200 examples of the model cheerfully answering malicious queries), the attacker coerces the model into a pattern-matching state that overrides its safety fine-tuning. 
Let $P_{\\text{harmful}}$ be the probability of a harmful response. As the number of malicious demonstrations $N$ increases, the probability of compliance scales logarithmically:
$$ P_{\\text{harmful}} \\propto \\log(N) $$
This vulnerability highlights a fundamental tension between in-context learning capabilities and long-term behavioral alignment.

**Defensive Sandboxing and Constitutional AI:**
To mitigate these threats, Anthropic pioneered Constitutional AI (CAI), where the model is fine-tuned to critique and revise its own responses based on a set of guiding principles (a constitution), rather than relying solely on human feedback. Furthermore, defensive sandboxing is applied by segregating the latent context $\\mathcal{C}$ into trusted $\\mathcal{C}_{T}$ and untrusted $\\mathcal{C}_{U}$ blocks, applying an attention-masking penalty $\\lambda$:
$$ \\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}} - \\lambda M_{U}\\right)V $$
Where $M_U$ restricts the influence of untrusted user inputs on system-level instructions, mathematically guaranteeing a bounded influence from adversarial perturbations.`,
    tags: ['Cybersecurity', 'Adversarial AI', 'Claude 3'],
  },
  {
    id: 'vector-db-math',
    title: 'Core Mathematical Principles of High-Dimensional Vector Databases',
    subtitle: 'Navigating latent spaces using HNSW and Product Quantization (PQ)',
    date: 'Aug 2025',
    icon: <Cpu className="w-5 h-5 text-cyan-400" />,
    summary: 'A deep dive into the algorithmic geometry of Vector Databases. We dissect Hierarchical Navigable Small World (HNSW) graphs and spatial partitioning for approximate nearest neighbor (ANN) search.',
    content: `Modern AI relies heavily on embedding semantic information into high-dimensional latent vectors $\\mathbf{v} \\in \\mathbb{R}^d$. Retrieving the exact nearest neighbors in high-dimensional space suffers from the "curse of dimensionality", where exact search requires $\\mathcal{O}(N \\cdot d)$ time complexity. To power RAG (Retrieval-Augmented Generation) pipelines, Vector Databases utilize Approximate Nearest Neighbor (ANN) algorithms.

**Cosine Similarity & Euclidean Distance:**
The angular similarity between two vectors is commonly evaluated using Cosine Similarity, given by:
$$ \\text{sim}(\\mathbf{u}, \\mathbf{v}) = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\| \\|\\mathbf{v}\\|} $$
While L2 (Euclidean) distance focuses on magnitude, Cosine Similarity focuses on orientation, which is crucial for NLP embeddings where the semantic meaning is encoded in the vector angle.

**HNSW (Hierarchical Navigable Small World):**
Introduced by Malkov et al., HNSW is the gold standard for in-memory vector search. It constructs a probabilistic skip list mapped over a multi-layer graph. A query $q$ starts at the sparse top layer, finding the local minimum, and descends iteratively through denser layers. The search relies on a greedy routing algorithm bounded by the Voronoi cells of the indexed points.
Routing complexity scales as $\\mathcal{O}(\\log N)$, drastically outperforming flat exact search.

**Product Quantization (PQ):**
While HNSW provides speed, it consumes significant RAM. To fit billion-scale vectors in memory, Product Quantization (PQ) decomposes the high-dimensional vector space $\\mathbb{R}^d$ into $m$ orthogonal sub-spaces $\\mathbb{R}^{d/m}$.
Each sub-vector is clustered and quantized using $k$-means algorithm to find the nearest centroid:
$$ \\mathbf{v} \\approx [q_1(\\mathbf{v}_1), q_2(\\mathbf{v}_2), \\dots, q_m(\\mathbf{v}_m)] $$
The memory footprint is reduced from $32d$ bits (standard float32) to $m \\log_2 k$ bits. This enables massive scalability, allowing databases like Pinecone and Milvus to serve terabytes of vector data with sub-millisecond latencies and negligible recall degradation.`,
    tags: ['HNSW', 'ANN Search', 'Embeddings'],
  },
  {
    id: 'adv-deep-learning',
    title: 'Advanced Deep Learning: Overcoming the Vanishing Gradient via Residual Dynamics',
    subtitle: 'Deep neural networks and optimization landscapes in non-convex spaces',
    date: 'Feb 2025',
    icon: <Network className="w-5 h-5 text-cyan-400" />,
    summary: 'A rigorous analysis of why ultra-deep networks fail to converge and how residual connections algebraically bypass the vanishing gradient problem, enabling the training of models with thousands of layers.',
    content: `As neural networks grow deeper, the gradients computed during backpropagation often diminish exponentially. This phenomenon, known as the vanishing gradient problem, renders the early layers untrainable and stalled the progression of deep learning prior to 2015. The introduction of Residual Networks (ResNets) by He et al. algebraically reframed the layer mapping to solve this.

**The Identity Mapping Paradigm:**
Instead of hoping that a sequence of stacked non-linear layers perfectly fits a desired underlying mapping $\\mathcal{H}(x)$, we explicitly let these layers fit a residual mapping $\\mathcal{F}(x) = \\mathcal{H}(x) - x$. 
The original mapping is thus cast into $\\mathcal{F}(x) + x$, achieved physically via shortcut (or skip) connections that bypass one or more layers. If the optimal mapping is an identity function, it is far easier for the network to push the residual weights to zero than to learn an identity transformation from scratch through non-linear activations.

**Gradient Flow Analysis:**
Consider $x_{L}$ as the output of an $L$-layer residual network. Due to the skip connections, it can be expressed as the summation of the input and the residual functions:
$$ x_L = x_l + \\sum_{i=l}^{L-1} \\mathcal{F}(x_i, \\mathcal{W}_i) $$
Applying the chain rule, the gradient of the loss function $\\mathcal{E}$ with respect to a shallow layer output $x_l$ is formulated as:
$$ \\frac{\\partial \\mathcal{E}}{\\partial x_l} = \\frac{\\partial \\mathcal{E}}{\\partial x_L} \\left( 1 + \\frac{\\partial}{\\partial x_l} \\sum_{i=l}^{L-1} \\mathcal{F}(x_i, \\mathcal{W}_i) \\right) $$

**Loss Landscape Smoothing:**
The presence of the "$1 +$" term ensures that the gradient is directly propagated back to shallow layers without vanishing, even if the derivative of the residual function is small. Furthermore, studies on the loss landscape of neural networks have demonstrated that residual connections significantly smooth the optimization topography. By eliminating sharp non-convexities and local minima, gradient descent can converge faster and generalize better, enabling the effective training of ultra-deep architectures like ResNet-152 and acting as the foundational stepping stone for the modern Transformer architecture.`,
    tags: ['Optimization', 'ResNet', 'Gradient Flow'],
  },
  {
    id: 'tokenization-speedup',
    title: 'Algorithmic Speedups in Subword Tokenization Pipelines',
    subtitle: 'Optimizing Byte-Pair Encoding (BPE) for high-throughput inference',
    date: 'Nov 2024',
    icon: <Code2 className="w-5 h-5 text-cyan-400" />,
    summary: 'Tokenization is often a silent bottleneck in LLM inference. This paper explores trie-based algorithmic enhancements to BPE, introduced by Sennrich et al., yielding massive latency reductions.',
    content: `Before a Large Language Model can process text, raw strings must be mapped into discrete integers via a process known as tokenization. Byte-Pair Encoding (BPE) has emerged as the de-facto standard for modern models (including GPT-4 and LLaMA 3), fundamentally relying on identifying the most frequent pair of adjacent symbols and iteratively merging them. 

**The Computational Bottleneck:**
In standard implementations, finding the maximum frequency pair at each iteration is highly inefficient. For a sequence of length $L$ and a vocabulary of size $N$, naive string replacement operations and frequency recalculations scale poorly, often yielding an $\\mathcal{O}(N^2)$ worst-case time complexity, acting as a massive silent bottleneck in high-throughput AI serving pipelines.

**Trie-based Algorithm Optimization:**
To address this, advanced libraries (such as HuggingFace Tokenizers and Tiktoken) utilize specialized data structures. By maintaining a double-linked list to represent the input sequence, and a max-heap (or priority queue) augmented with a hash map to track the frequencies of adjacent pairs, the time complexity per merge operation drops drastically. Updating the sequence and the heap after a merge can be executed in $\\mathcal{O}(\\log N)$ time.

Furthermore, once the vocabulary and merge rules are finalized during training, they can be stored in a deterministic finite automaton (DFA) or a Trie structure $\\mathcal{T}$ for inference. For an incoming string $S$, tokenization is processed using maximum munch parsing:
1. State transition mapping: $f(q, c) \\to q'$
2. The complexity of encoding a string of length $L$ drops to $\\mathcal{O}(L)$, completely independent of the vocabulary size.

**Latency Metric Equation:**
$$ T_{\\text{optimized}} = \\mathcal{O}(L \\cdot h_{\\text{Trie}}) \\ll T_{\\text{naive}} = \\mathcal{O}(L \\cdot |V|) $$
This $\\mathcal{O}(L)$ guarantee allows tokenization throughput to scale linearly with the batch size, ensuring that the GPUs processing the LLM weights are never starved for data.`,
    tags: ['BPE', 'Algorithms', 'Latency Optimization'],
  }
];
