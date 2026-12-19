class MovingAverage:

    def __init__(self, window: int = 3):
        self.window = window

    def predict(self, history: list[float]) -> list[float]:
        if not history:
            return []  # no forecast; detect_trend keeps the current pods for a short pred
        recent = history[-self.window:]
        avg = sum(recent) / len(recent)
        return [avg, avg]
