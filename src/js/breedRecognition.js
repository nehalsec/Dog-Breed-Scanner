// Mock AI breed recognition service
class BreedRecognitionService {
  constructor() {
    this.isProcessing = false;
  }

  // Simulate AI processing with realistic delay
  async recognizeBreed(imageData) {
    if (this.isProcessing) {
      throw new Error('Recognition already in progress');
    }

    this.isProcessing = true;

    try {
      // Simulate API call delay
      await this.delay(2000 + Math.random() * 2000);

      // Mock recognition logic - in real app, this would call actual AI service
      const result = this.generateMockResult();
      
      return result;
    } finally {
      this.isProcessing = false;
    }
  }

  // Generate realistic mock recognition results
  generateMockResult() {
    const random = Math.random();
    
    // 70% chance of single breed
    if (random < 0.7) {
      return this.generateSingleBreedResult();
    } 
    // 30% chance of mixed breed
    else {
      return this.generateMixedBreedResult();
    }
  }

  generateSingleBreedResult() {
    const randomBreed = getRandomBreed();
    const confidence = 75 + Math.random() * 20; // 75-95% confidence
    
    return {
      type: 'purebred',
      breeds: [{
        key: randomBreed.key,
        name: randomBreed.data.name,
        confidence: Math.round(confidence),
        percentage: 100
      }],
      primaryBreed: randomBreed.data
    };
  }

  generateMixedBreedResult() {
    // Check if we should use a known mixed breed combination
    if (Math.random() < 0.4) {
      const mixedBreed = MIXED_BREED_COMBINATIONS[
        Math.floor(Math.random() * MIXED_BREED_COMBINATIONS.length)
      ];
      
      const breeds = mixedBreed.breeds.map((breedKey, index) => {
        const breedData = getBreedData(breedKey);
        const baseConfidence = 60 + Math.random() * 20;
        
        return {
          key: breedKey,
          name: breedData.name,
          confidence: Math.round(baseConfidence),
          percentage: mixedBreed.percentages[index]
        };
      });

      return {
        type: 'mixed',
        mixName: mixedBreed.name,
        breeds: breeds,
        primaryBreed: getBreedData(breeds[0].key)
      };
    }

    // Generate random mixed breed
    const allBreeds = getAllBreedKeys();
    const numBreeds = 2 + Math.floor(Math.random() * 2); // 2-3 breeds
    const selectedBreeds = [];
    const usedIndices = new Set();
    
    // Select random breeds
    while (selectedBreeds.length < numBreeds) {
      const index = Math.floor(Math.random() * allBreeds.length);
      if (!usedIndices.has(index)) {
        usedIndices.add(index);
        selectedBreeds.push(allBreeds[index]);
      }
    }
    
    // Generate percentages that add up to 100
    const percentages = this.generatePercentages(numBreeds);
    
    const breeds = selectedBreeds.map((breedKey, index) => {
      const breedData = getBreedData(breedKey);
      const baseConfidence = 50 + Math.random() * 25;
      
      return {
        key: breedKey,
        name: breedData.name,
        confidence: Math.round(baseConfidence),
        percentage: percentages[index]
      };
    });

    // Sort by percentage (highest first)
    breeds.sort((a, b) => b.percentage - a.percentage);

    return {
      type: 'mixed',
      breeds: breeds,
      primaryBreed: getBreedData(breeds[0].key)
    };
  }

  generatePercentages(count) {
    if (count === 2) {
      const first = 50 + Math.floor(Math.random() * 30); // 50-80%
      return [first, 100 - first];
    } else if (count === 3) {
      const first = 40 + Math.floor(Math.random() * 20); // 40-60%
      const second = 20 + Math.floor(Math.random() * (60 - first)); // Remaining portion
      const third = 100 - first - second;
      return [first, second, third];
    }
    
    // Fallback for more breeds
    const percentages = [];
    let remaining = 100;
    
    for (let i = 0; i < count - 1; i++) {
      const max = Math.floor(remaining / (count - i));
      const min = Math.max(10, Math.floor(max * 0.3));
      const percentage = min + Math.floor(Math.random() * (max - min));
      percentages.push(percentage);
      remaining -= percentage;
    }
    
    percentages.push(remaining);
    return percentages;
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Check if service is currently processing
  isRecognizing() {
    return this.isProcessing;
  }
}

// Create global instance
const breedRecognitionService = new BreedRecognitionService();