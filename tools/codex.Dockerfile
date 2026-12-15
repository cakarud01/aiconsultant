FROM node:20-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates curl \
    && rm -rf /var/lib/apt/lists/* \
    && npm install -g @openai/codex
USER node
WORKDIR /workspace
RUN git config --global --add safe.directory /workspace
CMD ["bash"]
