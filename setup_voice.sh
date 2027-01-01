#!/bin/bash
# venv for the owner's voice (about 5 GB of packages, plus a 5 GB model on first use)
set -e
python3 -m venv --system-site-packages voice_env
voice_env/bin/pip install -q --index-url https://download.pytorch.org/whl/cpu torch torchaudio || voice_env/bin/pip install -q torch torchaudio
voice_env/bin/pip install -q --no-deps voxcpm
voice_env/bin/pip install -q torchcodec transformers einops inflect wetext soundfile librosa pydantic tqdm simplejson sortedcontainers safetensors huggingface-hub addict argbind scipy faster-whisper
