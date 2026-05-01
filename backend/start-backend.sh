#!/bin/bash
echo "========================================"
echo "  Backend PFE - Tunisie Telecom"
echo "========================================"
echo ""

export JAVA_HOME="/c/Program Files/Java/jdk-17"
export PATH="$JAVA_HOME/bin:$PATH"

echo "Configuration JAVA_HOME: $JAVA_HOME"
echo ""
echo "Demarrage du backend Spring Boot..."
echo ""

./mvnw spring-boot:run
