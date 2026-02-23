import pandas as pd
import re

def clean_area(area_str):
    if pd.isna(area_str):
        return None
    # Extract the first number found for sq.ft.
    match = re.search(r'([\d,.-]+)\s*sq\.ft\.', area_str.replace('\n', ' '))
    if match:
        val = match.group(1).replace(',', '')
        if '-' in val: # handle ranges by taking average
            parts = val.split('-')
            return (float(parts[0]) + float(parts[1])) / 2
        return float(val)
    return None

def clean_price(price_str):
    if pd.isna(price_str):
        return None
    price_str = price_str.replace('\n', ' ')
    # Extract number and unit (L or Cr)
    match = re.search(r'₹\s*([\d,.]+)\s*(L|Cr)', price_str)
    if match:
        val = float(match.group(1).replace(',', ''))
        unit = match.group(2)
        if unit == 'Cr':
            return val * 100 # convert to Lakhs
        return val
    return None

def extract_bhk(bhk_str):
    if pd.isna(bhk_str):
        return None
    match = re.search(r'(\d+)\s*BHK', str(bhk_str))
    if match:
        return int(match.group(1))
    return None

def extract_location(bhk_col):
    if pd.isna(bhk_col):
        return "Unknown"
    # Example: "2 BHK Apartment in Roadpali"
    match = re.search(r'in\s+(.+)', bhk_col)
    if match:
        return match.group(1).strip()
    return "Unknown"

def extract_bathrooms(bedroom_col):
    if pd.isna(bedroom_col):
        return None
    match = re.search(r'(\d+)\s*Bath', str(bedroom_col))
    if match:
        return int(match.group(1))
    return None

def main():
    df = pd.read_csv('data.csv')
    print(f"Original rows: {len(df)}")
    
    df['location'] = df['BHK'].apply(extract_location)
    df['bhk_val'] = df['BHK'].apply(extract_bhk)
    df['area_val'] = df['Total Area'].apply(clean_area)
    df['price_val'] = df['Price'].apply(clean_price)
    df['bath_val'] = df['bedroom'].apply(extract_bathrooms)
    
    # Drop rows with missing values in key columns
    cleaned_df = df.dropna(subset=['bhk_val', 'area_val', 'price_val'])
    
    # Final selection
    final_df = cleaned_df[['location', 'bhk_val', 'area_val', 'bath_val', 'price_val']].copy()
    final_df.columns = ['location', 'bhk', 'area', 'bathrooms', 'price']
    
    # Fill missing bathrooms with BHK as a heuristic
    final_df['bathrooms'] = final_df['bathrooms'].fillna(final_df['bhk'])
    
    print(f"Cleaned rows: {len(final_df)}")
    final_df.to_csv('cleaned_navi_mumbai_data.csv', index=False)
    print("Saved to cleaned_navi_mumbai_data.csv")

if __name__ == "__main__":
    main()
