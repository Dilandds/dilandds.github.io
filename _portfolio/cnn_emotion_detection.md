---
layout: page
title: Can a CNN Explain Its Own Emotion Predictions? <br> <em>Facial Expression Classification + Grad-CAM</em>
img: assets/img/portfolio/cnn-emotion/fer2013-samples.png
permalink: /cnn-emotion-detection/
importance: 3
category: Projects - Computer Vision
description: "A CNN trained from scratch on FER2013 to classify 7 facial expressions, with Grad-CAM used to check what it's actually looking at."
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
---

{% include apple/hero.liquid
    eyebrow="Computer Vision · PyTorch"
    title="Can a CNN Explain Its Own Emotion Predictions?"
    subtitle="A convolutional neural network trained from scratch to classify facial expressions into 7 categories on FER2013, with Grad-CAM applied to the final conv layer to visualise which regions of each face actually drove the prediction."
    meta="!Deep Learning,Facial Expression Recognition,Interpretability"
    tech="PyTorch,FER2013,Custom CNN,Grad-CAM,scikit-learn,Google Colab"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">Can a CNN Explain Its Own Emotion Predictions?</span> This project trains a small convolutional network from scratch (three conv/batchnorm/pool blocks feeding two fully-connected layers) on the FER2013 dataset (48x48 grayscale faces, 7 expression classes). Rather than reaching for a pretrained backbone, the model was kept deliberately small to match the dataset: FER2013 images are tiny and low-resolution, and a large pretrained network gains little from features learned on natural images at that scale.
  </p>
  <p>
    <a href="https://github.com/Dilandds/CNN-emotion-detection/blob/main/CCN_emotion_detection.ipynb" target="_blank">Notebook</a>
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Data"
      title="FER2013: small, grayscale, and unbalanced"
      lead="35,000+ labelled 48x48 faces across 7 expressions, with a class imbalance that shapes everything downstream."
  %}

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/cnn-emotion/fer2013-samples.png"
          thumb="/assets/img/portfolio/cnn-emotion/fer2013-samples.png"
          loading="eager"
          category="data"
      %}
      <figcaption class="apple-shot-caption">Sample faces from each of the 7 FER2013 classes</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/cnn-emotion/class-balance.png"
          thumb="/assets/img/portfolio/cnn-emotion/class-balance.png"
          loading="lazy"
          category="data"
      %}
      <figcaption class="apple-shot-caption">Training class balance: happy dominates at 7,215 images, disgust is a sliver at 436</figcaption>
    </figure>
  </div>

  <div class="apple-overview">
    <p>
      The <strong>disgust</strong> class is heavily underrepresented (about 17x fewer examples than happy), and that imbalance shows up directly in the results below rather than being hidden by it.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Model"
      title="A small CNN, sized to the data"
      lead="Three conv/batchnorm/pool blocks, dropout before the final layer, light augmentation: everything scaled down to match a small, low-resolution dataset."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">🧱</span>
      <h3>3x Conv/BN/Pool + 2 FC</h3>
      <p>Conv channels grow 1 → 32 → 64 → 128 across three blocks, each followed by batch norm, ReLU, and 2x2 max pooling, taking the 48x48 input down to 6x6 before flattening into a 256-unit fully-connected layer and a 7-way classification head.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🎲</span>
      <h3>Dropout + Light Augmentation</h3>
      <p>Dropout (p=0.5) before the final layer plus random horizontal flips and small rotations (±10°) on the training set; the main defenses against overfitting on a dataset this small, chosen over anything heavier that risks destroying the little signal 48x48 grayscale faces already carry.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">💾</span>
      <h3>Checkpointed to Drive</h3>
      <p>Trained on Colab, so checkpoints and training history are saved to Google Drive every 5 epochs, so the notebook can reload the final weights and resume analysis in a fresh session without retraining from scratch.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Results"
      title="56.8% test accuracy, and exactly where it breaks"
      lead="20 epochs, Adam optimiser, cross-entropy loss: the numbers plateau, and the confusion matrix shows why."
  %}

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/cnn-emotion/loss-accuracy-curves.png"
          thumb="/assets/img/portfolio/cnn-emotion/loss-accuracy-curves.png"
          loading="eager"
          category="results"
      %}
      <figcaption class="apple-shot-caption">Train/val loss and accuracy over 20 epochs; final test accuracy 56.8%, test loss 1.142</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/cnn-emotion/confusion-matrix.png"
          thumb="/assets/img/portfolio/cnn-emotion/confusion-matrix.png"
          loading="lazy"
          category="results"
      %}
      <figcaption class="apple-shot-caption">Confusion matrix: the model never once predicts disgust; happy (1,513/1,774 correct) and surprise are the strongest classes</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/cnn-emotion/sample-predictions.png"
          thumb="/assets/img/portfolio/cnn-emotion/sample-predictions.png"
          loading="lazy"
          category="results"
      %}
      <figcaption class="apple-shot-caption">Sample predictions on the test set: green is correct, red is wrong; fear and sad are the two most frequently confused</figcaption>
    </figure>
  </div>

  <div class="apple-overview">
    <p>
      The confusion matrix makes the class-imbalance problem concrete: <strong>disgust is never predicted once</strong> across the entire test set; every disgust example gets misclassified, most often as angry. With ~17x fewer training examples than happy, the model had too little signal to learn a distinct decision boundary for it, and it collapses into the visually similar angry class instead. Happy and surprise, the two best-represented and most visually distinct expressions, are the strongest performers.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Interpretability"
      title="Grad-CAM: checking what the model is actually looking at"
      lead="A custom Grad-CAM implementation hooked into the last conv layer, so predictions can be checked against the pixels that produced them rather than trusted blindly."
  %}

  <figure class="apple-shot">
    {% include image_fancybox.liquid
        full="/assets/img/portfolio/cnn-emotion/gradcam.png"
        thumb="/assets/img/portfolio/cnn-emotion/gradcam.png"
        loading="eager"
        category="interpretability"
    %}
    <figcaption class="apple-shot-caption">Top row: input face with true label. Bottom row: Grad-CAM heatmap over the same face with the predicted label; eyes and mouth region consistently dominate attention</figcaption>
  </figure>

  <div class="apple-overview">
    <p>
      Grad-CAM works by hooking forward and backward passes on the third conv block, global-average-pooling the gradients of the predicted class with respect to that layer's activations to get one importance weight per channel, then taking a weighted sum of the activation maps and upsampling back to input resolution. The resulting heatmaps consistently light up the eyes and mouth, the regions that carry the most expression-relevant information, which is a useful sanity check that the model is reading faces the way a person would, rather than latching onto background or lighting artifacts.
    </p>
  </div>

  <details class="apple-details">
    <summary>Implementation details</summary>
    <div class="apple-details-body">
      <p>PyTorch's <code>register_forward_hook</code> and <code>register_full_backward_hook</code> are attached to the model's third convolutional block. The forward hook captures that layer's output activations during a normal forward pass; the backward hook captures the gradients flowing back through that same layer once <code>.backward()</code> is called on the predicted class's score. Because both hooks fire automatically whenever data flows through the network, no changes to the model's own forward method are needed; Grad-CAM sits entirely outside the trained model as a wrapper. Once both tensors are captured, the gradients are averaged spatially per channel to produce per-channel importance weights, which are used to compute a weighted sum of the activation maps, then passed through a ReLU (keeping only positive, class-supporting evidence) and bilinearly upsampled from the conv layer's small spatial resolution back to the original 48&times;48 input size.</p>
    </div>
  </details>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Notes"
      title="What's next"
  %}

  <div class="apple-overview">
    <p><strong>Future Direction: Temporal Self-Supervised Pretraining on Video</strong></p>
    <ul>
      <li><strong>Signal:</strong> facial expression over time, not a single static frame.</li>
      <li><strong>Problem:</strong> labeling every video frame with an emotion is impractical.</li>
      <li><strong>Idea:</strong> predict the next frame's embedding from the current one, using unlabeled video, reusing the same convolutional backbone as the classifier, just swapping the classification head for a small predictor head.</li>
      <li><strong>Why it works without labels:</strong> expressions evolve smoothly, so the next frame is a free, automatic "correct answer" that needs no manual labeling.</li>
      <li><strong>Payoff:</strong> more robust to individual variation, and smoother, less flickery predictions on live video.</li>
      <li><strong>Limitation:</strong> no ready-made dataset of unlabeled facial video sequences exists at the scale FER2013 offers for static images, so this would require sourcing a video-based dataset or collecting footage across many people, since training on just one or two individuals risks learning person-specific patterns rather than general facial dynamics.</li>
    </ul>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">PyTorch</span>
    <span class="apple-tag">FER2013</span>
    <span class="apple-tag">Custom CNN</span>
    <span class="apple-tag">Grad-CAM</span>
    <span class="apple-tag">scikit-learn</span>
    <span class="apple-tag">torchvision transforms</span>
    <span class="apple-tag">Google Colab</span>
  </div>
</section>
