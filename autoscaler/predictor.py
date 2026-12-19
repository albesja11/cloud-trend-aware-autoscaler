class MovingAverage:

    def __init__(self, window: int = 3):
        self.window = window

    def predict(self, history: list[float]) -> list[float]:
        if not history:
            return [0.0, 0.0]
        recent = history[-self.window:]
        avg = sum(recent) / len(recent)
        return [avg, avg]
