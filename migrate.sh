#!/bin/bash
set -a
source .env.local
set +a
npx prisma db push --skip-generate
