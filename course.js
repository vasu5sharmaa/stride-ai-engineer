const course=`
#Python Programming
Variables & data types|Variable ek naam hai jo value ko refer karta hai. Quotes mein number bhi text hota hai. Python mein type value ka hota hai.|age = 21; print(type(age).__name__)|int|Store your name, age, CGPA and eligibility. Print all four types.
Operators & input|input() text deta hai. Numeric calculation se pehle convert karo. // floor division hai.|print(int("9") // 2)|4|Read minutes and display hours and remaining minutes.
Conditions|if se pehli true branch chalti hai. Equality ke liye == use karo.|print("pass" if 80 >= 80 else "retry")|pass|Classify marks at 60 and 80. Test both boundaries.
Loops|range ka stop exclude hota hai. while mein exit condition update karo.|print(sum(range(1,5)))|10|Sum even numbers through n using both loop types.
Nested loops|Outer loop rows aur inner loop columns handle kar sakta hai.|print(len([(i,j) for i in range(3) for j in range(2)]))|6|Print a triangle of stars and count iterations.
Strings|Strings immutable hain. Slice ka end exclude hota hai.|print("Python"[1:4])|yth|Normalize a sentence and check if it is a palindrome.
Week 1 review|Input, branching aur iteration ko bina notes combine karo.|print("AI" * 2)|AIAI|Build a menu-driven marks calculator with a quit option.
Lists|List mutable hai. Assignment same object share kar sakta hai.|a=[1]; b=a; b.append(2); print(len(a))|2|Remove duplicates while retaining the first occurrence.
Tuples & sets|Tuple ordered aur immutable hai. Set unique elements rakhta hai.|print(len(set((3,3,2))))|2|Find common skills between two job descriptions.
Dictionaries|Dictionary key se value lookup karti hai. get missing key ke liye default de sakta hai.|print({"ai":2}.get("ml",0))|0|Build a word-frequency counter.
Comprehensions|Expression har selected item par apply hota hai.|print([x*x for x in range(4) if x%2])|[1, 9]|Map each nonempty word to its length.
Functions & arguments|return caller ko value deta hai. print sirf display karta hai.|def add(x,y=2): return x+y~print(add(4))|6|Write a reusable percentage function with zero-total handling.
Lambda, map & filter|map transform karta hai. filter predicate ke true items rakhta hai. reduce values ko combine karta hai.|print(sum(map(lambda x:x+1,[1,2])))|5|Filter even scores and sum their squares.
Week 2 review|Collections aur functions se problem ko small steps mein todo.|print(len(dict.fromkeys("banana")))|3|Create a contact directory with add, search and delete.
Recursion|Base case calls ko rokta hai. Har step problem chhoti honi chahiye.|def f(n): return 1 if n==0 else n*f(n-1)~print(f(4))|24|Write recursive digit sum and trace the call stack.
Modules & environments|Module code organize karta hai. venv dependencies ko isolate karta hai.|import math; print(math.isqrt(30))|5|Create a venv and import a function from your own module.
Files & JSON|with file ko close karta hai. loads JSON text ko Python value mein badalta hai.|import json; print(json.loads('[1,2]')[0])|1|Save three job records to JSON and read them back.
Exceptions|Specific exception catch karne se unrelated bugs visible rehte hain.|try: int("AI")~except ValueError: print("invalid")|invalid|Retry numeric input on invalid text.
Classes & objects|Class blueprint hai. self current instance ko refer karta hai.|class Job: pass~j=Job(); j.role="ML"; print(j.role)|ML|Create a Job class with a constructor and status update method.
Inheritance & polymorphism|Child class parent ka method override kar sakti hai.|class A:~    def run(self): return 1~class B(A):~    def run(self): return 2~print(B().run())|2|Implement two model classes with different predict methods.
Encapsulation & abstraction|Public method se implementation details hide kar sakte ho. _name internal use ka convention hai.|class Score:~    def get(self): return 80~print(Score().get())|80|Use a property to validate a score from 0 to 100.
Iterators & generators|yield ek value dekar execution pause karta hai. next resume karta hai.|g=(x*x for x in range(3)); next(g); print(next(g))|1|Yield file lines lazily and handle exhaustion.
Closures & decorators|Closure enclosing scope remember karta hai. Decorator function ko wrap kar sakta hai.|def plus(n): return lambda x:x+n~print(plus(3)(5))|8|Write a decorator that counts calls.
Python mini project|Data storage ko user interface se alag rakho taki functions test ho sakein.|print(sum(j=="Applied" for j in ["Applied","Saved"]))|1|Build a CLI application tracker with JSON persistence.
Python mock interview|Mutable defaults calls ke beech share ho sakte hain. None use karke fresh list banao.|def f(a=[]): a.append(1); return len(a)~f(); print(f())|2|Refactor your tracker and explain three tests without notes.
#DSA with Python
Time complexity;Arrays;Prefix sums;Linear search|Input double karne par operations ka growth compare karo. Prefix sums se repeated range totals fast milte hain.|A scan visiting each of n items once takes|O(n)|Build prefix totals for [2,4,1,3] and verify every interval by scanning.
Strings;Hash maps;Sets;Two sum|Hash lookup average constant time le sakta hai. Seen values store karke repeated scans bachao.|Average dictionary lookup time|O(1)|Find two distinct indices summing to 9 in [2,7,4,5].
Sorting;Binary search;Lower bound;Two pointers|Sorted data mein comparison ke basis par candidates hata sakte ho. Binary search har step search space half karta hai.|Binary search worst-case time|O(log n)|Sort [5,1,3,3] and locate the first 3. Trace pointer moves.
Fixed windows;Sliding windows;Stacks;Queues|Window mein incoming item add aur outgoing remove karo. Stack latest aur queue earliest item nikalti hai.|Stack removal order|LIFO|Track the last three requests and the maximum sum of three consecutive latencies.
Linked lists;List reversal;Cycle detection;DSA mock|Node next ka reference rakhta hai. Reversal mein link overwrite karne se pehle next save karo.|End marker in a standard Python singly linked list|None|Build 1 → 2 → 3 and reverse it. Test an empty list too.
#SQL
SELECT & WHERE;CRUD;Grouping;HAVING;Joins|WHERE grouping se pehle rows filter karta hai. HAVING grouped results par condition lagata hai.|Clause filtering grouped totals|HAVING|Create jobs and companies tables. Count applications per company including zero.
Subqueries;CTEs;Window functions;Ranking;SQL mock|Window function rows preserve karta hai. PARTITION BY har group ka calculation restart karta hai.|Ranking with ties and no gaps|DENSE_RANK|Rank salaries within each company including ties.
#Mathematics & Statistics
Mean & median;Variance;Standard deviation|Mean outlier se move hota hai. Median sorted data ka center hai. Standard deviation variance ka square root hai.|Median of 1, 2, 90|2|Calculate all four statistics before and after adding 100.
Probability;Conditional probability;Bayes rule|P(A given B) ke liye A aur B ka joint probability P(B) se divide karo jab P(B)>0.|If joint is 0.2 and P(B) is 0.5, conditional probability is|0.4|Make a two-way table for 100 predictions and reverse the conditioning.
Vectors;Matrices;Dot product|Same position ke components multiply karke sum karna dot product hai. Matrix multiplication mein rows aur columns pair hote hain.|Dot product of [1,2] and [3,4]|11|Compute a 2 by 2 matrix times a vector manually.
Derivatives;Chain rule;Gradient descent|Gradient local steepest increase dikhata hai. Loss kam karne ke liye small step opposite direction mein lo.|Derivative of x² at x=3|6|Trace five updates for x² starting at 3 with learning rate 0.1.
#Data Analysis
NumPy arrays;Shapes;Broadcasting;Vectorization|Trailing dimensions equal ya one hon toh NumPy broadcasting possible hai.|Shape of (3,1) plus (1,4)|(3,4)|Center each column of a 3 by 4 array without loops.
Pandas indexing;Missing values;Duplicates;GroupBy|Missing aur zero ka meaning alag ho sakta hai. GroupBy key ke according records split karta hai.|Pandas method that flags nulls|isna|Audit a jobs CSV for missing salaries and duplicate records. Summarize by role.
Matplotlib;Seaborn;Outliers;EDA report|Distribution ke liye histogram aur do numeric variables ka relation dekhne ke liye scatter plot use karo.|Plot for a numeric distribution using bins|Histogram|Plot salaries by role and explain one outlier without deleting it.
#Machine Learning
Learning types;Train-test split;Preprocessing;Data leakage;Pipelines|Preprocessing sirf training set par fit karo. Test data se learned statistics bhi leakage hain.|Data used to fit a scaler|Training set|Build a split-first pipeline and identify a feature unavailable at prediction time.
Linear regression;MAE & RMSE;Logistic regression;KNN;Naive Bayes|Regression continuous target predict karti hai. Binary logistic regression sigmoid se probability estimate deti hai.|Mean absolute error for absolute errors 2 and 4|3|Compare a simple baseline and a model on suitable numeric or binary targets.
Decision trees;Random forests;Boosting;XGBoost;SVM|Forest multiple trees ki predictions combine karta hai. Boosting sequentially previous errors ko address karti hai.|Ensemble of randomized trees trained independently|Random forest|Compare a shallow tree against another classifier with identical splits.
Confusion matrix;Precision & recall;F1 score;ROC-AUC;Thresholds|Precision = TP/(TP+FP). Recall = TP/(TP+FN). Threshold change se trade-off dikhta hai.|Recall for TP=8 and FN=2|0.8|Compute both metrics at two thresholds and discuss missed deepfakes.
K-means;PCA;Cross-validation;Tuning;ML project|K-means closest centroid use karta hai. PCA high variance directions choose karta hai. Validation par settings select karo.|Linear dimensionality reduction using variance|PCA|Compare scaled features with and without PCA in cross-validation. Keep the test set untouched.
#Deep Learning & PyTorch
Tensors;Perceptrons;Layers;Activations;Forward pass|Neuron weighted sum plus bias par activation lagata hai. ReLU negative inputs zero karti hai.|ReLU of -3|0|Pass a two-feature tensor through one linear layer and verify by hand.
Loss functions;Backpropagation;Optimizers;Batches;Training loop|backward gradients compute karta hai. Optimizer step weights update karta hai. Gradients clear karna yaad rakho.|PyTorch method computing gradients on a scalar loss|backward|Train a tiny network and log loss for five epochs.
Convolutions;Pooling;Batch normalization;Dropout;Image transforms|Convolution shared filter se local features nikalta hai. Pooling spatial size reduce kar sakti hai.|Width after 2-wide pooling with stride 2 on width 8, no padding|4|Trace an image through two convolution and pooling blocks.
Transfer learning;EfficientNet-B0;MBConv;Channel attention;DeepGuard review|Pretrained backbone reuse kar sakte ho. Squeeze-and-excitation channel importance learn karta hai.|Technique reusing pretrained weights|Transfer learning|Explain DeepGuard from image to prediction. Verify splits and report one actual failure case.
#NLP & Transformers
Text cleaning;Tokenization;Bag of words;TF-IDF|Tokenization text ko units mein todti hai. IDF common terms ka weight reduce karta hai.|Term weighting using inverse document frequency|TF-IDF|Compare token counts and term weights across three job descriptions.
Embeddings;Cosine similarity;RNN;LSTM|Embeddings dense vectors hain. Cosine similarity nonzero vectors ka normalized dot product hai.|Cosine of perpendicular nonzero vectors|0|Compare two sentence vectors by hand and explain loss of word order in averaging.
Attention;Self-attention;Positional encoding;Transformer blocks|Attention queries aur keys compare karke values ka weighted mix banata hai. Position information order batati hai.|Q and K compute weights applied to which vectors?|Values|Trace a three-token attention matrix and explain one row.
#Generative AI & RAG
LLM basics;Prompt design;Context limits;Sampling;Structured output|Model next token distribution estimate karta hai. Lower temperature generally output ko more predictable banata hai.|Sampling parameter that rescales logits|Temperature|Compare two prompts extracting skills from the same job post. Check the JSON fields.
Document loading;Chunking;Metadata;FAISS;Semantic search|Chunks ke embeddings index mein store karo. Query ko compatible embedding space mein encode karo.|What records the source path for a chunk?|Metadata|Split a RepoMind file into functions and attach paths and line ranges.
Retrieval;Top-k;Reranking;Grounded generation;Citations|Retriever candidates laata hai. Reranker relevance ke basis par order refine karta hai. Source se claims verify karo.|Stage that reorders retrieved candidates|Reranking|Trace one RepoMind question from query to cited lines. Include an unanswerable query.
Hallucinations;Retrieval evaluation;Fine-tuning;LoRA;RepoMind demo|Recall at k relevant items ka retrieved fraction hai. LoRA small low-rank updates train karta hai.|Recall when 3 of 4 relevant chunks are retrieved|0.75|Label five repo questions and measure recall. Separate planned features from working ones.
#Agentic AI
Tools;Function schemas;State;Routing;LangGraph|Tool inputs schema se validate karo. State next step decide karne ke liye context rakhti hai.|Structure defining allowed tool arguments|Schema|Sketch a read-only research assistant with a search tool and a stop state.
MCP concepts;Permissions;Retry limits;Human review;Agent evaluation|Agent ko minimum permissions do. Retry count bound karo aur external actions pe explicit review rakho.|Principle of minimum necessary permissions|Least privilege|Simulate a tool failure and verify the workflow stops after two retries.
#FastAPI & Backend
HTTP;Routes;Pydantic;Validation;API tests|Route method aur path combine karta hai. Request body schema invalid data ko reject kar sakta hai.|HTTP method commonly used to read a resource|GET|Design a jobs endpoint and test one valid and one invalid request.
PostgreSQL;Transactions;Async I/O;Logging;Backend project|Transaction operations ko unit ki tarah group karti hai. Failure par rollback partial changes se bachata hai.|SQL command undoing an uncommitted transaction|ROLLBACK|Save a job and status history together. Simulate a failed second insert.
#Docker, Cloud & MLOps
Linux;Git;Dockerfile;Images;Containers|Dockerfile se image build hoti hai. Container image ka runnable instance hai.|Template used to start a container|Image|Package a small API and document a reproducible local start command.
Cloud basics;CI/CD;Model versions;Monitoring;Final mock interview|Model version ke saath metrics aur data version record karo. Input distribution change ko monitor karo.|Change in input feature distribution over time|Data drift|Prepare a deployment checklist, rollback plan and a two-minute walkthrough of both projects.
`.trim()
const cards=`
Time complexity|Two nested full scans of n elements|O(n²)
Arrays|Python list index for the last element|-1
Prefix sums|If P[i] sums the first i values, sum of [l,r) is|P[r]-P[l]
Linear search|Worst comparisons in an unsorted list of n values|n
Strings|Python slice to reverse s|s[::-1]
Hash maps|Hashable identifiers used to look up values|Keys
Sets|Operation returning only shared members|Intersection
Two sum|For target t and current x, look up|t-x
Sorting|Python function returning a new sorted list|sorted
Binary search|Required ordering property of the input array|Sorted
Lower bound|First position whose value is at least the target|Lower bound
Two pointers|For a pair sum too large in ascending order, move which end inward?|Right
Fixed windows|To slide a sum, add incoming and subtract which item?|Outgoing
Sliding windows|For positive numbers and an excessive sum, shrink from which side?|Left
Stacks|Operation removing the top item|pop
Queues|Queue removal order|FIFO
Linked lists|Reference stored alongside data in a singly linked node|next
List reversal|Pointer to the already reversed part|Previous
Cycle detection|Fast pointer steps per slow step in Floyd's usual algorithm|2
DSA mock|Space used by a set of n distinct values|O(n)
SELECT & WHERE|SQL clause filtering individual rows|WHERE
CRUD|SQL statement adding rows|INSERT
Grouping|Clause forming groups|GROUP BY
HAVING|Filter for COUNT(*) > 2 after grouping|HAVING
Joins|Join retaining all rows on the left even without matches|LEFT JOIN
Subqueries|Query nested within another query|Subquery
CTEs|Keyword introducing a common table expression|WITH
Window functions|Keyword introducing a window specification|OVER
Ranking|Function assigning 1,1,3 to two tied leaders and the next person|RANK
SQL mock|Aggregate counting all rows including nulls|COUNT(*)
Mean & median|Arithmetic mean of 2, 3 and 7|4
Variance|Population mean of squared deviations from the mean|Variance
Standard deviation|Standard deviation for variance 16|4
Probability|Probability of heads for a fair coin|0.5
Conditional probability|Probability of A given B equals joint probability divided by|P(B)
Bayes rule|Prior times likelihood divided by evidence gives the|Posterior
Vectors|Length of vector [3,4] in Euclidean space|5
Matrices|Output shape of (2,3) times (3,5) by matrix multiplication|(2,5)
Dot product|Dot product of perpendicular vectors|0
Derivatives|Slope of 3x+2|3
Chain rule|Rule for differentiating nested functions|Chain rule
Gradient descent|Parameter controlling update step size|Learning rate
NumPy arrays|Array attribute indicating element type|dtype
Shapes|Array attribute listing dimension sizes|shape
Broadcasting|Dimension size compatible with any other aligned size|1
Vectorization|Operating on whole arrays without explicit Python loops|Vectorization
Pandas indexing|Indexer selecting by integer position|iloc
Missing values|Pandas method replacing missing values|fillna
Duplicates|DataFrame method removing repeated rows|drop_duplicates
GroupBy|Pandas method for splitting rows by a key|groupby
Matplotlib|Function commonly used to display a Matplotlib figure|show
Seaborn|Seaborn function for a color-coded correlation matrix|heatmap
Outliers|Q3 minus Q1 is known by this abbreviation|IQR
EDA report|Measure of linear association between two numeric variables|Pearson correlation
Learning types|Learning from labeled examples|Supervised learning
Train-test split|Subset reserved for final evaluation|Test set
Preprocessing|Centering and dividing by standard deviation|Standardization
Data leakage|Using information unavailable at prediction time during training|Data leakage
Pipelines|Object chaining transformations and an estimator|Pipeline
Linear regression|Model fitting a linear function to continuous targets|Linear regression
MAE & RMSE|Metric that squares errors before averaging and taking a root|RMSE
Logistic regression|Binary logistic link inverse mapping scores to probabilities|Sigmoid
KNN|What does k count in KNN?|Neighbors
Naive Bayes|Assumption about features given the class|Conditional independence
Decision trees|Terminal prediction node|Leaf
Random forests|Sampling with replacement for training trees|Bootstrap sampling
Boosting|Ensemble strategy fitting learners sequentially|Boosting
XGBoost|Family of boosting used by XGBoost|Gradient boosting
SVM|Gap maximized by a hard-margin SVM|Margin
Confusion matrix|Predicted positive but actually negative|False positive
Precision & recall|Fraction of positive predictions that are correct|Precision
F1 score|Harmonic mean of precision and recall|F1 score
ROC-AUC|Expected ROC-AUC of random ranking|0.5
Thresholds|Raising the positive cutoff generally decreases which count?|Predicted positives
K-means|Mean position of points in a cluster|Centroid
PCA|Direction capturing maximum variance|First principal component
Cross-validation|Number of validation turns in five-fold CV|5
Tuning|Configuration selected before fitting, such as max depth|Hyperparameter
ML project|Simple reference predictor for model comparison|Baseline
Tensors|Number of dimensions of a scalar tensor|0
Perceptrons|Constant added to the weighted sum|Bias
Layers|PyTorch fully connected layer|nn.Linear
Activations|Function mapping a negative number to zero and preserving positives|ReLU
Forward pass|Computing predictions from inputs and current weights|Forward pass
Loss functions|Common loss for multiclass logits with class indices|Cross entropy
Backpropagation|Calculus rule that propagates gradients through layers|Chain rule
Optimizers|Optimizer method updating parameters in PyTorch|step
Batches|Number of batches for 100 examples at size 20|5
Training loop|Optimizer method clearing old gradients|zero_grad
Convolutions|Small weight grid sliding over an image|Kernel
Pooling|Operation taking the largest value in each region|Max pooling
Batch normalization|Layer normalizing activations with batch statistics during typical training|Batch normalization
Dropout|Layer randomly masking activations during training|Dropout
Image transforms|Random training transformations increasing sample variety|Augmentation
Transfer learning|Keeping pretrained parameters unchanged during training|Freezing
EfficientNet-B0|Scaling strategy balancing width, depth and resolution in EfficientNet|Compound scaling
MBConv|Mobile inverted bottleneck convolution abbreviation|MBConv
Channel attention|Pooling commonly squeezing each channel to a single mean|Global average pooling
DeepGuard review|To avoid leakage, keep frames from the same source video in how many splits?|1
Text cleaning|Converting AI to ai is called|Lowercasing
Tokenization|Basic text unit passed to a language model after encoding|Token
Bag of words|Sentence information lost when retaining only term counts|Word order
TF-IDF|Component downweighting terms found in many documents|IDF
Embeddings|Dense numeric representation of a token or document|Embedding
Cosine similarity|Cosine similarity of identical nonzero vectors|1
RNN|Information passed from one recurrent step to the next|Hidden state
LSTM|Gate deciding which cell information to discard|Forget gate
Attention|Normalization commonly applied to attention scores|Softmax
Self-attention|Attention with queries, keys and values from one sequence|Self-attention
Positional encoding|Information specifying token order|Position
Transformer blocks|Connection adding a block input back to its output|Residual connection
LLM basics|Autoregressive language models predict the next|Token
Prompt design|Prompting with a handful of demonstrations|Few-shot prompting
Context limits|Maximum token span available to a model in one request|Context window
Sampling|Sampling limited to the k most likely tokens|Top-k
Structured output|Common structured text format with objects and arrays|JSON
Document loading|Step reading source documents into a pipeline|Loading
Chunking|Shared text between adjacent chunks|Overlap
Metadata|Source information attached to a retrieved segment|Metadata
FAISS|Library for efficient dense vector similarity search|FAISS
Semantic search|Search by meaning using embeddings|Semantic search
Retrieval|Selecting relevant passages for a question|Retrieval
Top-k|How many candidates at most for k=5?|5
Reranking|Second-stage scoring of search candidates|Reranking
Grounded generation|Appropriate response when evidence is missing|Abstain
Citations|Source locator alongside file path for a code answer|Line range
Hallucinations|Unsupported factual claim generated by a model|Hallucination
Retrieval evaluation|Fraction of retrieved items that are relevant|Precision
Fine-tuning|Adapting model weights using additional training|Fine-tuning
LoRA|Low-rank adaptation abbreviation|LoRA
RepoMind demo|Evaluation set containing queries and verified source passages|Labeled test set
Tools|External callable operation available to an agent|Tool
Function schemas|List of fields that must be provided in JSON Schema|required
State|Information preserved across steps in a workflow|State
Routing|Choosing the next step based on current state|Routing
LangGraph|Unit of work connected by edges in a graph|Node
MCP concepts|Protocol for exposing tools and context to AI applications|MCP
Permissions|Access mode suitable for viewing without edits|Read-only
Retry limits|Maximum attempts with two retries after the first try|3
Human review|Recommended checkpoint before sending an external message|Human approval
Agent evaluation|Fraction of runs achieving the goal|Task success rate
HTTP|Status code for a missing resource|404
Routes|URL component such as /jobs identifying an endpoint location|Path
Pydantic|Common base class for Pydantic models|BaseModel
Validation|Checking a payload against constraints|Validation
API tests|Expected HTTP response family for success|2xx
PostgreSQL|Constraint ensuring a unique non-null row identifier|Primary key
Transactions|SQL command finalizing a transaction|COMMIT
Async I/O|Python keyword suspending a coroutine until a result is ready|await
Logging|Identifier linking log entries from a single request|Request ID
Backend project|HTTP method commonly used to create a job record|POST
Linux|Shell command printing the working directory|pwd
Git|Command listing modified and staged files|git status
Dockerfile|Instruction specifying the base image|FROM
Images|Command building a Docker image|docker build
Containers|Command creating and starting a container from an image|docker run
Cloud basics|Storage category suitable for model artifact files|Object storage
CI/CD|Automated integration checks on code changes|CI
Model versions|System tracking trained model artifacts and versions|Model registry
Monitoring|Time from request to response|Latency
Final mock interview|Reverting a deployment to a previous working version|Rollback
`.trim().split('\n').map(x=>x.split('|'))
