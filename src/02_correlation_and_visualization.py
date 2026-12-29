import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# Load summary dataset
DATA_PATH = os.path.join("results", "vidarbha_lst_pm25_summary.csv")
df = pd.read_csv(DATA_PATH)

print("=== Vidarbha LST & PM2.5 Summary ===")
print(df)

# Check correlations between numeric columns
numeric_cols = df.select_dtypes(include=[np.number]).columns
corr_matrix = df[numeric_cols].corr()

plt.figure(figsize=(8, 6))
sns.heatmap(corr_matrix, annot=True, cmap="coolwarm", fmt=".2f", linewidths=0.5)
plt.title("Correlation Matrix: Urbanization, LST & PM2.5 (Vidarbha)")
plt.tight_layout()
plt.savefig("results/correlation_heatmap.png", dpi=300)
plt.show()

# Plot temporal trend for Mean LST and PM2.5
fig, ax1 = plt.subplots(figsize=(9, 5))

color1 = "tab:red"
ax1.set_xlabel("Year")
ax1.set_ylabel("Mean LST (°C)", color=color1)
ax1.plot(df["year"], df["mean_lst_c"], marker="o", color=color1, linewidth=2, label="Mean LST (°C)")
ax1.tick_params(axis="y", labelcolor=color1)

ax2 = ax1.twinx()
color2 = "tab:blue"
ax2.set_ylabel("Mean PM2.5 (µg/m³)", color=color2)
ax2.plot(df["year"], df["mean_pm25_ugm3"], marker="s", linestyle="--", color=color2, linewidth=2, label="Mean PM2.5")
ax2.tick_params(axis="y", labelcolor=color2)

plt.title("Spatio-Temporal Trend: LST vs PM2.5 in Vidarbha (2005–2025)")
fig.tight_layout()
plt.savefig("results/lst_pm25_trend.png", dpi=300)
plt.show()
