# Demo hosting and maintenance

The eight original public Hugging Face Space URLs are preserved. Three existing CPU allocations run the models; the other five Spaces are static entry pages embedding the appropriate shared app. All eight pages were verified as running on 30 November 2026. No additional compute allocation or paid hardware was requested.

| Public Space | Active application |
| --- | --- |
| [ScribeLens](https://huggingface.co/spaces/Faizan11112/doc2markdown-vlm) | Dedicated document-to-Markdown app |
| [DDPM](https://huggingface.co/spaces/Faizan11112/ddpm-face-generator) | Vision worker, root app |
| [Pix2Pix](https://huggingface.co/spaces/Faizan11112/pix2pix-sketch-colorization) | Language/Pix2Pix worker, root app |
| [Sentiment Classifier](https://huggingface.co/spaces/Faizan11112/SentimenetClassifier) | [Sentiment route](https://faizan11112-pix2pix-sketch-colorization.hf.space/sentiment/) |
| [Neural Storyteller](https://huggingface.co/spaces/Faizan11112/neural-storyteller-image-captioning-seq2seq) | [Captioning route](https://faizan11112-pix2pix-sketch-colorization.hf.space/captioning/) |
| [RAG Direct](https://huggingface.co/spaces/Faizan11112/RAG-Direct) | [RAG route](https://faizan11112-pix2pix-sketch-colorization.hf.space/rag/) |
| [DCGAN / WGAN-GP](https://huggingface.co/spaces/Faizan11112/dcgan-wgan-anime-generation) | [GAN route](https://faizan11112-ddpm-face-generator.hf.space/gans/) |
| [CycleGAN](https://huggingface.co/spaces/Faizan11112/cyclegan-sketch-photo) | [CycleGAN route](https://faizan11112-ddpm-face-generator.hf.space/cyclegan/) |

The vision worker additionally provides the [MAE / ViT demo](https://faizan11112-ddpm-face-generator.hf.space/mae/). Its existing [Streamlit URL](https://mae-vit-self-supervised-image-representation.streamlit.app/) is a lightweight entry page for the same trained-model interface.

## Runtime behavior

- ScribeLens remains a separate Gradio app. The two shared workers use Python 3.11, CPU-only PyTorch, separate supervised app processes and an Nginx proxy on port 7860.
- Language-model and ResNet weights are cached into the language worker's image at build time. The original captioning checkpoint, GAN/CycleGAN checkpoints and MAE weights are also available in their worker images.
- Cold starts and model initialization still take time. Full DDPM sampling and document extraction can take several minutes on CPU. Concurrent requests share the container's CPU; availability does not imply GPU speed or simultaneous dedicated resources for every project.
- Each static entry has an **Open demo** link for a full-page view. Static app hosts use `.static.hf.space`; the original `huggingface.co/spaces/...` URLs remain the public entry points.

## Source updates

The workers' `artifacts.json` files pin child source and weights to immutable, previously verified revisions. To update a child app:

1. Update its source or checkpoint in the original project repository.
2. Update the corresponding worker manifest to the new revision and verify its build.
3. Test the direct route and the original public Space page, including uploads and downloads. Editing an unused Python file on a static entry page alone does not update the running process.

The original Python files, checkpoints and Git history remain in the entry-page repositories. Standalone deployments can be restored from their recorded previous revisions when sufficient CPU quota is available. Local source backups and deployment/test records remain in ignored `local-only/` and `test-results/` folders.

## Uploads and API clients

Streamlit uploads are tested inside the public Hugging Face viewer, not only as standalone pages. Its native HTTPS embedding setting uses a `SameSite=None; Secure` XSRF cookie, while XSRF validation, CORS checks and explicit host/origin allowlists remain enabled. Missing-token upload requests are rejected with HTTP 403.

Gradio clients for an app moved behind a static entry must use its direct shared route. For example, CycleGAN's Gradio API is under `https://faizan11112-ddpm-face-generator.hf.space/cyclegan/gradio_api/`. A static Space is an entry page, not the old standalone Gradio API host.

## Model and data scope

RAG Direct's public CPU demo uses synthetic administrative notes or authorized JSONL uploads, with the original embedding model and FLAN-T5-base. The original Phi-3 research script is retained. The restricted clinical corpus is not redistributed.

MAE uses the owner's original architecture and supplied epoch-28 checkpoint with strict loading and checksum verification. Its visualization reverses per-patch normalization using source-image patch statistics. Per-image PSNR/SSIM are conditional visualization measurements, not independently reproduced dataset benchmarks or proof of blind missing-pixel recovery.

Real inference smoke tests verify that workflows complete and images/text are returned. They do not reproduce every repository's training/evaluation results.
